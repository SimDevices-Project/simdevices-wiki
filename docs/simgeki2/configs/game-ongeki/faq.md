# 连接到「オンゲキ」：常见问题

以下排查适用于 SimGEKI 2。先完成[连接教程](/simgeki2/configs/game-ongeki/)，再根据实际使用的 `DLL模式` 或 `IO4兼容` 模式检查对应配置。

## 设备已连接，但游戏没有输入

在 [SimGEKI-WebControl](https://simdevices.bysb.net/SimGEKI-WebControl/) 的 `工作模式` 页面读取当前模式，并核对[连接教程](/simgeki2/configs/game-ongeki/)中对应的配置段。设备模式与游戏配置需要一致。检查 USB 线与连接状态；连接时不要按住 `Coin`，否则设备会进入固件更新模式。参见[常见轻微故障排查](/simgeki2/troubleshooting/faq)。

## 读卡器和灯板的 COM 端口应该怎么填

按[连接计算机](/simgeki2/configs/connect-to-pc/)教程，分别查看两个 USB 串行设备的 `总线报告的设备描述`，使用各自描述末尾的 `COMx` 配置端口，完成后重新插拔。两项需要分别确认，示例中的 `COM1` 不代表所有设备或两项功能都使用该端口。

`DLL模式` 的按键和摇杆输入由 `simgeki_io.dll` 通过 USB HID 读取；读卡器和灯板的串口配置应单独检查。当前 DLL 的默认 HID 标识为 `VID=0CA3`、`PID=0021`、`MI=05`，通常无需修改。[默认配置与读取方式](https://github.com/SimDevices-Project/mu3io-simgeki/blob/aa15360855b4dfa4c308fdb0d55f73b29ac706b1/config.c)。

## DLL 的配置改了没有生效，或 F1／F2／F3 没有反应

将 `simgeki_io.ini` 放在 `simgeki_io.dll` 同一目录，修改其中的 `[input]` 段，保存后重新启动游戏。`segatools.ini` 中的 `[mu3io] path` 仍需指向实际使用的 DLL。

默认 `keyboard=0`，不会启用键盘输入；需要改用键盘输入时，将 `[input]` 中的 `keyboard` 改为 `1`。该设置会用键盘映射替代对应的设备按键输入。默认 `F1`、`F2`、`F3` 分别对应 `Test`、`Service`、`Coin`，具体以当前 ini 为准。[DLL 配置样例](https://github.com/SimDevices-Project/mu3io-simgeki/blob/aa15360855b4dfa4c308fdb0d55f73b29ac706b1/simgeki_io.ini)、[键盘输入实现](https://github.com/SimDevices-Project/mu3io-simgeki/blob/aa15360855b4dfa4c308fdb0d55f73b29ac706b1/mu3io.c)。

## 摇杆不居中，或左右范围不正确

先在 WebControl 中让摇杆自然居中，执行 `重置摇杆` 并 `保存配置`，参见[摇杆反馈数值不正常](/simgeki2/troubleshooting/lever)。随后按[连接教程的「校准摇杆」](/simgeki2/configs/game-ongeki/?id=校准摇杆)在游戏测试菜单中完成初始化、左右端点采集并保存。设备的中位设置与游戏内的范围校准都需要完成。

## 按键正常，灯光却没有响应

先核对 `segatools.ini` 的 `[led15093] enable`：本教程的 `DLL模式` 使用 `1`，`IO4兼容` 使用 `0`。然后检查灯板端口及连接。

使用 DLL 时，还需确认配套 hook 版本支持该 DLL 的灯光接口；输入正常不能单独证明灯光接口已兼容。当前 DLL 提供 `mu3_io_led_init` 与 `mu3_io_led_set_colors`，不同 hook 版本对这些接口的支持可能不同。[DLL 灯光实现](https://github.com/SimDevices-Project/mu3io-simgeki/blob/aa15360855b4dfa4c308fdb0d55f73b29ac706b1/mu3io.c)。

## 读卡器不亮，是不是损坏了

读卡器在没有通信时指示灯可能不亮。先确认电脑识别到设备，再检查读卡器对应端口和当前模式的读卡器配置，参见[常见轻微故障排查](/simgeki2/troubleshooting/faq)。DLL 的按键输入配置不能替代读卡器配置；不要仅凭指示灯判断硬件损坏。

## 更新固件后需要重新配置哪些项目

按[更新固件](/simgeki2/configs/update-firmware/)教程重新检查工作模式、各功能的 COM 端口，并让摇杆居中后重新保存设备配置。再检查游戏连接配置和游戏内摇杆校准。此前保存的端口和校准结果需要重新核对。

?> DLL 配置与接口说明按官方源码提交 `aa15360855b4dfa4c308fdb0d55f73b29ac706b1` 核对。使用其他版本时，以配套说明及实际日志为准。
