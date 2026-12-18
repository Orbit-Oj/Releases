# Orbit OJ · 版本下载

此仓库用于分发公开版本。Windows 便携版、安装包与 Android APK 按版本保存在 [GitHub Releases](https://github.com/Orbit-Oj/Releases/releases)。程序包不包含题库、私信、成员资料或密钥。

## 发布方式

在本仓库新建 GitHub Release。标签用 v1.2.3 形式，先上传以 Orbit-OJ 开头的文件（.exe、.msi、.apk、.html 或 .zip），再发布。工作流按稳定版本号生成 versions.json，保留每个版本的说明、链接、大小和 GitHub 提供的 SHA-256。更换附件后手动运行 Build version catalog 刷新。已发布的文件不建议覆盖，应递增版本。

客户端在联网时检查更新，提供版本说明和手动下载。下载后可在应用中核对校验值。校验值用来发现下载损坏，生产安装包仍应由发行者签名。此处不保存签名密钥，不生成虚构版本，不进行静默安装。
