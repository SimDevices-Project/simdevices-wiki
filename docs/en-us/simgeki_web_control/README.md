# SimGEKI WebControl

!> The online configuration tool currently supports only SimGETRO/SimGEKI products. It is not for SimPad products.

SimGEKI WebControl is a web-based firmware management and configuration tool for SimGETRO/SimGEKI products. It provides basic operating mode selection, joystick calibration, input and card reader tests, and firmware management.

- [Open the online tool](https://simdevices.bysb.net/SimGEKI-WebControl/)
- [GitHub repository](https://github.com/SimDevices-Project/SimGEKI-WebControl)

> Much of this tool was developed using AI tools and may contain many bugs or other problems. Please report them by opening an issue on GitHub.

## Device configuration

The Device Configuration (`设备配置`) tab lets you change the operating mode, read the serial number, and run basic joystick and lighting tests.

### Connecting a device

Before using any feature on this tab, click Connect Device (`连接设备`) and allow your browser to access your USB device list. Select the device named `SimGEKI Config`.

### Joystick configuration

**Calibrate Joystick (`校准摇杆`)**: Every device is calibrated before shipping. Recalibrate the joystick after reinstalling it or updating the firmware. To calibrate it, place the joystick in the center position and click Calibrate Joystick (`校准摇杆`). Remember to save afterward.

**Read Joystick Information (`读取摇杆信息`)**: Read the raw and processed joystick input values to help assess its status. The values appear in Device Status (`设备状态`).

### Input mode

**Read Current Input Mode (`读取当前输入模式`)**: Read the device's current operating mode and display it in the dropdown below. The available values are IO4-compatible (`IO4兼容`), DLL input (`DLL输入`), and keyboard emulation (`模拟键盘`).

**Set Input Mode (`设置输入模式`)**: Set the device to the selected operating mode. Save the configuration to retain it after the device loses power.

### Debugging

**Enable Live Monitoring (`开启实时监控`)**: Continuously read and display raw joystick input values.

**Lighting Test (`灯光测试`)**: Send a lighting test command. All light groups on the device display red, green, blue, and white in sequence.

### Save or discard

**Save Configuration (`保存配置`)**: Click this button to retain your changes after the device loses power.

**Discard Configuration (`放弃配置`)**: Discard all changes and reload the last saved configuration.

### Device status

After a successful connection, this panel displays the connection status, serial number, and joystick status.

### Configuration log

This panel displays logs of the actions you perform on this page.

## IO4 test

The IO4 Test (`IO4测试`) tab provides standard input testing for any IO4-compatible device. Test the device's button inputs directly in the browser.

## Card reader test

The Card Reader Test (`读卡器测试`) tab provides basic tests for compatible card readers. After connecting to the appropriate serial port, it can simulate communication from a compatible host to test basic reader functions.

## Firmware flashing

Here you can obtain and install the latest SimGETRO/SimGEKI firmware, or manually flash a specific firmware file.

For firmware update instructions, see:

- [Update SimGETRO firmware](/en-us/simgetro/configs/update-firmware/)
- [Update SimGEKI 2 firmware](/en-us/simgeki2/configs/update-firmware/)
