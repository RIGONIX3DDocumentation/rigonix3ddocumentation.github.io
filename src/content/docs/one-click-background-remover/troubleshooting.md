---
title: "Troubleshooting"
description: "Common problems and the licence."
sidebar:
  order: 4
---

## Troubleshooting

Common issues and their solutions:

| Issue | Solution |
| --- | --- |
| "Could not find u2netp.onnx" | The model file must be inside Assets/. Verify it was not deleted during import. |
| "Failed to load model" | Ensure Inference Engine 2.2.2+ is installed via Package Manager (com.unity.ai.inference). |
| Halo artifacts on edges | Enable Anti Halo and increase Cleanup. For stubborn halos, raise Threshold slightly above 0.5. |
| Edges too soft | Reduce Edge Softness toward 0, or disable Smooth Edges for hard binary cutoffs. |
| Edges too hard / jagged | Increase Edge Softness toward 1 and ensure Smooth Edges is enabled. |
| Processing is slow | Check Console for backend messages. GPU Compute is significantly faster than CPU fallback. |
| Output is 320×320 | Enable Preserve Size in Settings. When off, output matches model resolution. |

## License

This asset is licensed for use in your Unity projects per the standard Unity Asset Store End User License Agreement (EULA). The U2Net-P model included with this package is licensed under the Apache License 2.0.
