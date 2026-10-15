# Abnormal Joystick Readings

Incorrect joystick readings usually occur when the joystick has not been calibrated after flashing firmware, or when it has not been calibrated within the application. If you have ruled out a loose cable, follow these steps to calibrate joystick input on the device.

## Calibrating the Joystick Offset

Some software requires the joystick reading to be near `0x8000`. Follow these steps to let the controller automatically calculate and configure an offset so that its returned data meets this requirement.

1. Switch to the Device Configuration (`设备配置`) tab at the top of the page.
2. Select Connect Device (`连接设备`) on the page.
3. Position the device's joystick in the exact center.
4. Click Reset Joystick (`重置摇杆`).
5. Click Save Configuration (`保存配置`).

---

For calibration within an application, refer to that application's instructions.
