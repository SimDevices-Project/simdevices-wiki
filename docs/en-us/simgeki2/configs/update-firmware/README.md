# Updating the Firmware

Follow these steps to update the firmware on your SimGEKI 2.

## Online Update

Visit [SimGEKI WebControl](https://simdevices.bysb.net/SimGEKI-WebControl/) and follow the steps below to update.

### Flashing the Firmware

First, flash the firmware to your controller as follows.

1. Hold the `Coin` button while connecting the controller to your computer.
2. Select Connect Device and Initialize (`连接设备并初始化`) on the page.
3. Select the required firmware on the Firmware Download (`固件下载`) page, or select a local firmware file under Local Firmware File (`本地固件文件`).
4. Click Flash Firmware (`烧入固件`) and wait for the progress bar to finish.
5. Click Verify Firmware (`验证固件`) and wait for the progress bar to finish.
6. Select Jump to Application (`跳转程序`) on the web page. If an error occurs during the jump, manually disconnect and reconnect the device.

### Calibrating the Joystick Offset

Some software requires the joystick reading to be near `0x8000`. Follow these steps to let the controller automatically calculate and configure an offset so that its returned data meets this requirement.

1. Switch to the Device Configuration (`设备配置`) tab at the top of the page.
2. Select Connect Device (`连接设备`) on the page.
3. Position the device's joystick in the exact center.
4. Click Reset Joystick (`重置摇杆`).
5. Click Save Configuration (`保存配置`).

### Reconfiguring Port Numbers

In some cases, port numbers may change after a firmware update. You may need to reconfigure them to meet the requirements of specific software.

Refer to this section to configure port numbers:

- [Connecting to a Computer](/en-us/simgeki2/configs/connect-to-pc/)

## Contributing to Firmware Development

To contribute to firmware development, visit the following two repositories and read their documentation. Thank you for your contribution!

[SimGEKI main firmware repository](https://github.com/SimDevices-Project/SimGEKI)

[SimGEKI-IAP application repository](https://github.com/SimDevices-Project/SimGEKI-IAP)
