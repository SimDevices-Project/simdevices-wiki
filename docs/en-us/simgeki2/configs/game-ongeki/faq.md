# Connecting to ONGEKI (オンゲキ): FAQ

The troubleshooting below applies to SimGEKI 2. Complete the [connection guide](/en-us/simgeki2/configs/game-ongeki/) first, then check the configuration for the DLL mode (`DLL模式`) or IO4-compatible mode (`IO4兼容`) you are actually using.

## The Device Is Connected, but the Game Receives No Input

Read the current mode on the Operating Mode (`工作模式`) page in [SimGEKI-WebControl](https://simdevices.bysb.net/SimGEKI-WebControl/), then check the corresponding configuration section in the [connection guide](/en-us/simgeki2/configs/game-ongeki/). The device mode and game configuration must match. Check the USB cable and connection; do not hold `Coin` while connecting, as this puts the device into firmware update mode. See [Troubleshooting Common Minor Issues](/en-us/simgeki2/troubleshooting/faq).

## Which COM Ports Should I Use for the Card Reader and Lighting Board?

Follow the [Connecting to a Computer](/en-us/simgeki2/configs/connect-to-pc/) guide to check the Bus reported device description (`总线报告的设备描述`) of each of the two USB Serial Devices. Configure each port using the `COMx` at the end of its own description, then disconnect and reconnect the device. Check the two entries separately: the example `COM1` does not mean that all devices or both functions use that port.

In DLL mode (`DLL模式`), `simgeki_io.dll` reads button and joystick input over USB HID; check the serial port configuration for the card reader and lighting board separately. The current DLL's default HID identifiers are `VID=0CA3`, `PID=0021`, and `MI=05`, which usually do not need to be changed. [Default configuration and input reading](https://github.com/SimDevices-Project/mu3io-simgeki/blob/aa15360855b4dfa4c308fdb0d55f73b29ac706b1/config.c).

## DLL Configuration Changes Have No Effect, or F1/F2/F3 Do Not Respond

Place `simgeki_io.ini` in the same directory as `simgeki_io.dll`, edit its `[input]` section, save, and restart the game. The `[mu3io] path` setting in `segatools.ini` must still point to the DLL actually in use.

The default `keyboard=0` disables keyboard input. To use keyboard input, change `keyboard` in `[input]` to `1`. This replaces the corresponding device button input with keyboard mappings. By default, `F1`, `F2`, and `F3` map to `Test`, `Service`, and `Coin`, respectively; refer to your current ini file for the actual mappings. [Example DLL configuration](https://github.com/SimDevices-Project/mu3io-simgeki/blob/aa15360855b4dfa4c308fdb0d55f73b29ac706b1/simgeki_io.ini), [keyboard input implementation](https://github.com/SimDevices-Project/mu3io-simgeki/blob/aa15360855b4dfa4c308fdb0d55f73b29ac706b1/mu3io.c).

## The Joystick Is Off-Center, or Its Left/Right Range Is Incorrect

First, let the joystick rest naturally in the center, then use Reset Joystick (`重置摇杆`) and Save Configuration (`保存配置`) in WebControl. See [Abnormal Joystick Readings](/en-us/simgeki2/troubleshooting/lever). Then follow [Calibrating the Joystick in the connection guide](/en-us/simgeki2/configs/game-ongeki/?id=calibrating-the-joystick) to initialize it, record the left and right endpoints, and save in the game's test menu. Both the device's center setting and the in-game range calibration must be completed.

## The Buttons Work, but the Lights Do Not Respond

First check `[led15093] enable` in `segatools.ini`: this guide uses `1` for DLL mode (`DLL模式`) and `0` for IO4-compatible mode (`IO4兼容`). Then check the lighting board port and connection.

When using the DLL, also confirm that the accompanying hook version supports the DLL's lighting interfaces. Working input alone does not prove lighting interface compatibility. The current DLL provides `mu3_io_led_init` and `mu3_io_led_set_colors`; support for these interfaces may vary between hook versions. [DLL lighting implementation](https://github.com/SimDevices-Project/mu3io-simgeki/blob/aa15360855b4dfa4c308fdb0d55f73b29ac706b1/mu3io.c).

## The Card Reader Does Not Light Up. Is It Broken?

The card reader's indicator may remain off when there is no communication. First confirm that the computer recognizes the device, then check the card reader's port and its configuration for the current mode. See [Troubleshooting Common Minor Issues](/en-us/simgeki2/troubleshooting/faq). The DLL's button input configuration does not replace the card reader configuration; do not infer hardware damage from the indicator alone.

## What Needs to Be Reconfigured After a Firmware Update?

Follow the [Updating the Firmware](/en-us/simgeki2/configs/update-firmware/) guide to recheck the operating mode and each function's COM port, center the joystick, and save the device configuration again. Then check the game connection configuration and in-game joystick calibration. Previously saved ports and calibration results need to be checked again.

?> The DLL configuration and interface descriptions were checked against official source commit `aa15360855b4dfa4c308fdb0d55f73b29ac706b1`. For other versions, refer to their accompanying instructions and actual logs.
