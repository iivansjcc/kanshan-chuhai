# Browser vision dependencies

The application downloads the following unmodified runtime/model assets on demand. It does not bundle their weights into its HTML.

- TensorFlow.js 4.22.0 / MobileNet model package 2.1.1: Google / TensorFlow Authors, Apache-2.0. https://github.com/tensorflow/tfjs-models/tree/master/mobilenet ; https://github.com/tensorflow/tfjs/blob/master/LICENSE
- ONNX Runtime Web 1.20.1: Microsoft, MIT. https://github.com/microsoft/onnxruntime/blob/main/LICENSE
- U²-Net / U2NETP: Xuebin Qin et al., Apache-2.0. https://github.com/xuebinqin/U-2-Net ; https://github.com/xuebinqin/U-2-Net/blob/master/LICENSE
- ONNX weight conversion distributed by rembg: https://github.com/danielgatis/rembg/releases/download/v0.0.0/u2netp.onnx ; upstream preprocessing reference https://github.com/danielgatis/rembg/blob/main/rembg/sessions/u2netp.py (rembg, MIT).

Model integrity: SHA-256 `309c8469258dda742793dce0ebea8e6dd393174f89934733ecc8b14c76f4ddd8`, 4,574,861 bytes. Also matches the upstream published MD5 `8e83ca70e441ab06c318d82300c84806`.

Runtime download paths are version-pinned to the npm CDN. Browser images are not sent to these sources. No generative image service is used in this pipeline.
