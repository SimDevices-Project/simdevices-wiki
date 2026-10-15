# Circuits and Firmware

You can find the schematics and PCB layouts for all circuit designs on the [> OSHWHub Open Source Platform <](https://oshwhub.com/handle/simgetro-public).

SimGETRO is an arcade-style game controller. You may use the open source materials to build one yourself for noncommercial use.

## Main Controller

### Specifications

- Uses the WCH CH32V203-C8T6 as the main controller, with a RISC-V architecture, and a CH422 as the lighting control chip.
- Supports 6PIN common-anode integrated microswitches, with a 5V supply voltage.
- Provides 3 WS2811/WS2812 signal outputs.
- Provides 1 UART signal output at 3.3V, which can drive devices such as a PN532 reader.
- Provides 1 SPI signal output at 3.3V, which can drive devices such as a magnetic encoder.
- Supports 2 high/low level inputs with onboard pull-ups. Open-drain inputs can also produce a high-level signal. These can be used for signal inputs from devices such as photoelectric sensors.
- Supports 5 ordinary button signal inputs, which can also be programmed for other uses.
- Includes a debug interface with a 5V power supply.

## Firmware

You can obtain the firmware source code from the [> Main Controller Source Repository <](https://github.com/SimDevices-Project/SimGEKI) on GitHub.

For the program to work properly, you must also compile and flash the [> IAP Program <](https://github.com/SimDevices-Project/SimGEKI-IAP) so that it can boot into the main application correctly.

Please note that the source code may be updated at any time, and its usability and completeness are not guaranteed. The source code in the repository does not make use of all the chip's capabilities. Contributions to its development are welcome.

You need to compile the source code to obtain the firmware. To compile it, install `EIDE` in VSCode as your development and build environment, then use EIDE to install `RISCV_GCC` and `OPENOCD_WCH 8.2.0`. If you use another version of `openocd`, change your toolchain path under `构建配置->右键菜单` (Build configuration -> right-click menu) in the `EIDE项目` (EIDE project). Please note that changing the toolchain version may prevent the code from compiling.

To flash the firmware, we recommend using `WCHISPTools` and flashing over USB.

## Reader

### Description

The early design drew on the [HINATA](https://hinata.neri.moe/) reader antenna design. We would like to express our thanks here.

- 2024-10-13: Updated the reader PCB circuit design. The new design offers better compatibility and can read irregularly shaped cards.

### Specifications

- Uses a PN532 as the reader IC and WS2812 for LED lighting.
- UART input; an IRQ signal was not included in the design.
- The PN532 uses a 3.3V supply, and the WS2812 uses a 5V supply.
- 4P XH2.54 input for PN532 power and UART signals.
- 3P PH2.0 input for WS2812 power and LED signals.

### Usage

Use a reversed XH2.54 4P cable and a reversed PH2.0 3P cable to connect the reader to the main controller. **The reader implementation in the main controller repository is still being improved.** The source code also includes CDC passthrough test code for a PC to test the hardware. Contributions to develop and improve this part are welcome.

Also, **the antenna impedance matching was calculated using a calculator**, so there is no guarantee that the impedance matching is consistent with the actual operating frequency. At present, it can only be described as barely working. Guidance from someone with expertise on a better impedance matching configuration would be appreciated.

## Front I/O Panel

### Description

Provides USB-B and 3.5mm audio inputs, with ESD protection.

### Specifications

- USB-B to XH2.54 4P, with ESD protection.
- 3.5mm audio to PH2.0 3P.

## Rear I/O Panel

### Description

3.5mm audio output.

### Specifications

- PH2.0 3P to 3.5mm audio.

## Side Key Backlighting

### Description

Provides side key backlighting and an optocoupler signal adapter.

### Specifications

- One WS2811 signal input, 5V, PH2.0 3P.
- One optocoupler signal extension, PH2.0 3P.

## Integrated Microswitch

### Description

Provides a microswitch signal while receiving LED signals for illumination. You need to use the matching housing to secure it to the bottom of the button.

### Specifications

- PH2.0 6P connector, providing one switch signal and one 5V common-anode RGB signal input.