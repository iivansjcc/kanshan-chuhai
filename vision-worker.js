// Browser-only inference. No uploaded image leaves this worker.
let segmenter, classifier;
const CDN='https://cdn.jsdelivr.net/npm/';
const status=text=>postMessage({type:'status',text});
async function classify(canvas){
 if(!classifier){status('正在加载产品识别模型…');importScripts(CDN+'@tensorflow/tfjs@4.22.0/dist/tf.min.js');importScripts(CDN+'@tensorflow-models/mobilenet@2.1.1/dist/mobilenet.min.js');await tf.setBackend('cpu');await tf.ready();classifier=await mobilenet.load({version:2,alpha:1});}
 return classifier.classify(canvas,3);
}
async function segment(canvas,modelURL){
 if(!segmenter){status('正在下载抠图模型，首次使用需要稍等…');importScripts(CDN+'onnxruntime-web@1.20.1/dist/ort.min.js');ort.env.wasm.numThreads=1;ort.env.wasm.proxy=false;ort.env.wasm.wasmPaths=CDN+'onnxruntime-web@1.20.1/dist/';const r=await fetch(modelURL,{credentials:'same-origin',signal:AbortSignal.timeout(90000)});if(!r.ok)throw Error('model_download');const bytes=await r.arrayBuffer();const hash=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)),x=>x.toString(16).padStart(2,'0')).join('');if(hash!=='309c8469258dda742793dce0ebea8e6dd393174f89934733ecc8b14c76f4ddd8')throw Error('model_integrity');segmenter=await ort.InferenceSession.create(bytes,{executionProviders:['wasm'],graphOptimizationLevel:'all'});}
 status('AI 正在分离产品与背景…');
 const c=new OffscreenCanvas(320,320),ctx=c.getContext('2d');ctx.fillStyle='#fff';ctx.fillRect(0,0,320,320);ctx.drawImage(canvas,0,0,320,320);const rgb=ctx.getImageData(0,0,320,320).data,n=320*320,mean=[.485,.456,.406],std=[.229,.224,.225],data=new Float32Array(3*n);let max=1;for(let i=0;i<rgb.length;i+=4)max=Math.max(max,rgb[i],rgb[i+1],rgb[i+2]);for(let k=0;k<3;k++)for(let i=0;i<n;i++)data[k*n+i]=(rgb[i*4+k]/max-mean[k])/std[k];
 const result=await segmenter.run({[segmenter.inputNames[0]]:new ort.Tensor('float32',data,[1,3,320,320])});const scores=result[segmenter.outputNames[0]].data;let lo=Infinity,hi=-Infinity;for(let i=0;i<n;i++){lo=Math.min(lo,scores[i]);hi=Math.max(hi,scores[i]);}if(!Number.isFinite(hi)||hi-lo<1e-6)throw Error('no_foreground');const mask=new Uint8ClampedArray(n);for(let i=0;i<n;i++)mask[i]=Math.round((scores[i]-lo)/(hi-lo)*255);return mask;
}
onmessage=async({data})=>{let image;try{image=await createImageBitmap(data.blob);const c=new OffscreenCanvas(image.width,image.height),ctx=c.getContext('2d');ctx.fillStyle='#fff';ctx.fillRect(0,0,c.width,c.height);ctx.drawImage(image,0,0);let mask=null,predictions=[],errors=[];try{mask=await segment(c,data.modelURL)}catch{errors.push('抠图未完成：模型下载或设备运行失败。可重试，或使用手动裁剪。')}
 try{status('AI 正在识别产品品类…');predictions=await classify(c)}catch{errors.push('品类识别未完成，请手动选择产品类别。')}
 postMessage({type:'result',mask,predictions,errors},mask?[mask.buffer]:[]);
}catch{postMessage({type:'error',message:'无法读取这张图片，请尝试另一张。'})}finally{image?.close()}};
