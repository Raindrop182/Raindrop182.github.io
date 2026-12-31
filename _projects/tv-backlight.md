---
title: Synced Monitor Backlight
short: Synced Backlight
summary: LED backlight synced to monitor using ESP32
where: Personal Project
when: December 2026
tools: ESP32, C++

featured: true
order: 2

video: /assets/media/backlight.mp4
alt: LED lights synced to what the monitor displays
---
Using an ESP32 microcontroller and 75 individually addressable WS2812B LEDs, I built a real-time ambient backlight synchronized to my monitor. The project involved writing low latency C++ software, configuring ESP32 firmware, and troubleshooting hardware.

**Architecture**

I wrote a C++ application to run on my laptop that captures my current screen and computes an RGB value for each LED by averaging a local, overlapping region of the display around its position (about 1/64 of the screen). The chosen LED colors are then transmitted to the ESP32 via UDP. I chose UDP over other communication protocols because I wanted to prioritize speed, and a few dropped packets here and there wouldn't have any obvious visual impact. The microcontroller then listens for incoming packets and drives the WS2812B LED lights.

The circuit itself is relatively straightforward. The ESP32 and LED strip share a common 5V power supply and ground. I included a 390 ohm resistor on the data line to protect the first LED from voltage spikes, along with a 1000uF capacitor across 5V and ground to smooth voltage fluctuations.

![circuit schematic](/assets/media/backlight_schematic.png)

**Fixing lag**

Initially, there was a noticeable lag between what appeared on the screen and the colors of the LED lights. To diagnose the bottleneck, I profiled the C++ program with timers. I discovered that the screen capture step of the loop took over 100ms, which would result in a noticeably laggy 10 FPS. At this point, I was using the Windows Graphics Device Interface API, which I realized forced a slow, synchronous stall through a legacy compatibility layer. After some research, I refactored the code to use DXGI Desktop Duplication instead, which is dramatically faster for real-time streaming. This improved my latency for each update to the LEDs to under 10ms, which was more than enough for seamless, real-time syncing with my screen.

**Fine-tuning colors**

It was super interesting to research how to make the colors more realistic and pleasing to the eye. I learned a lot about the quirks of how our eyes perceive light and the techniques people have developed over many decades to adjust displays for our eyes, dating back to the transition from black-and-white to color television.

*Saturation boost*: Averaging a region of pixels often muddys the color together into a grayish shade. To prevent this, I pushed each color channel away from the pixel's grayscale value by a fixed amount. I calculated the grayscale value of each pixel using this formula: 0.299f * r + 0.587f * g + 0.114f * b. The uenven weights are due to the fact that our eyes see green as much brighter than red, and blue as the dimmest. These standard luma weights were originally developed in 1953 during the transition from grayscale to color TV, when engineers needed a brightness signal that older black-and-white sets could still display.

*Gamma correction*: Our eyes are much more sensitive to small differences in dark tones than in bright ones. Unlike monitors which inherently account for this, LEDs output light linearly, meaning dim colors jump up in brightness far more quickly than they should. To make brightness scale smoothly to the eye, I mapped every RGB value through a gamma curve lookup table.

I also applied adaptive smoothing with an exponential moving average to hide frame-to-frame noise, and utilized FastLED's color correction, which makes white appear more neutral by adjusting for the fact that our eyes perceive green far more than blue or red.

**Hardware issues**

While playing around with the colors, I noticed something startling. What should've been pure white looked noticeably yellow, and got even more yellow the further down the strip it was. After fiddling around with the software, I finally caved and grabbed a multimeter. I measured 3.6V at the start of the LED strip and 3.1V at the end, meaning there was a major voltage drop along the line and I wasn't even starting at the voltage I should've been with a 5V power source! Note that at this point, everything was still prototyped on a breadboard. As I wiggled some wires, the LEDs suddenly flickered, and everything snapped back to a crisp 5V.

Clearly, my breadboard full of easily dislodged jumper wires wasn't going to cut it anymore. I soldered the entire circuit onto a perfboard, eliminating any more janky hardware issues. Yay!

![perfboard](/assets/media/backlight_board.jpg)

Now that my backlight was secure and complete, I could finally sit back, relax, and enjoy some movies.

<video src="/assets/media/backlight_movie.mp4" autoplay muted loop playsinline preload="auto"></video>

 [GitHub code](https://github.com/Raindrop182/Monitor-Synced-LED-Backlights/)


