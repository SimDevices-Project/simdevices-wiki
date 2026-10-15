# Updating the Firmware

Follow these steps to update the firmware on your SimGETRO.

## Online Update

Visit [SimGEKI WebControl](https://simdevices.bysb.net/SimGEKI-WebControl/), then follow the steps below to update.

### Flashing the Firmware

First, follow these steps to flash the firmware to your controller.

1. Hold down the `Coin` button while connecting the controller to your computer.
2. Select `连接设备并初始化` (Connect device and initialize) on the page.
3. Select the firmware you need on the `固件下载` (Firmware download) page, or choose a local firmware file under `本地固件文件` (Local firmware file).
4. Click `烧入固件` (Flash firmware) and wait for the progress bar to complete.
5. Click `验证固件` (Verify firmware) and wait for the progress bar to complete.
6. Select `跳转程序` (Jump to application) on the page. If an error occurs, manually disconnect and reconnect the device.

### Calibrating the Joystick Offset

Some software requires the value returned by the joystick to be close to `0x8000`. Follow these steps to have the controller automatically calculate and configure the offset so that the device returns data that meets this requirement.

1. Switch to the `设备配置` (Device configuration) tab at the top of the page.
2. Select `连接设备` (Connect device) on the page.
3. Place the device's joystick in the center position.
4. Click `重置摇杆` (Reset joystick).
5. Click `保存配置` (Save configuration).

### Reconfiguring Port Numbers

In some cases, port numbers may change after updating the firmware. If this happens, you may need to reconfigure the port numbers to meet the requirements of specific software.

Refer to this section to configure the port numbers:
- [Connecting to a Computer](/en-us/simgetro/configs/connect-to-pc/)

## Contributing to Firmware Development

If you would like to contribute to firmware development, visit the following two repositories and read the relevant documentation. Thank you for your contribution!

[SimGEKI Main Firmware Repository](https://github.com/SimDevices-Project/SimGEKI)

[SimGEKI-IAP Repository](https://github.com/SimDevices-Project/SimGEKI-IAP)