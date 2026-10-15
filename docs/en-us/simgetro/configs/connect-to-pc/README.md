# Connecting to a Computer

## Configuration

We recommend configuring your computer as follows for a better experience.

1. Connect the controller to your computer using the included USB cable.
2. Follow the steps for your operating system to open `设备和打印机` (Devices and Printers).
   - **Windows 11**:
     1. Open `设置` (Settings).
     2. Go to `蓝牙和其他设备` (Bluetooth & devices).
     3. Select `显示更多设备` (View more devices).
     4. Find `更多设备和打印机设置` (More devices and printer settings) at the bottom.
   - **Windows 10**
     1. Open `控制面板` (Control Panel).
     2. Select `查看设备和打印机` (View devices and printers) under `硬件和声音` (Hardware and Sound).
3. Find `SimGEKI` or `SimGETRO` in the device list, right-click it, and select `属性` (Properties).
4. Switch to the `硬件` (Hardware) tab.
5. Double-click either `USB 串行设备` (USB Serial Device).
6. Select `改变设置` (Change settings) in the window that opens.
7. Switch to the `详细信息` (Details) tab.
8. Find and select `总线已报告设备描述符` (Bus reported device description) in the `属性` (Property) drop-down list.
9. In the displayed value, such as `Card Reader COM1`, note the final `COM1`. Please note that this value may be something other than `COM1`.
10. Switch to the `端口设置` (Port Settings) tab and click `高级(A)...` (Advanced...).
11. In the window that opens, find `COM 端口号(P)` (COM Port Number) and set it to the value noted in step 9, which is `COM1` in this example.
12. Click `确定` (OK).
13. Click `确定` (OK).
14. Double-click the other `USB 串行设备` (USB Serial Device) and configure it by following steps 6–13.
15. Click `确定` (OK).
16. After completing the configuration above, disconnect the cable connecting the controller to your computer, then reconnect it.
17. Enjoy using your device.
