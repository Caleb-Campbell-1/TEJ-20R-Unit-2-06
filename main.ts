/* Copyright (c) 2025 MTHS All rights reserved
 * 
 * Created by: Caleb Campbell
 * Created on: Sept 2025
 * This program turns an LED on and off
 */

basic.clearScreen()
basic.showIcon(IconNames.Happy)

input.onButtonPressed(Button.A, function () {
    // This turns on an LED
    basic.showIcon(IconNames.Yes)
    pins.digitalWritePin(DigitalPin.P16, 1)
})

input.onButtonPressed(Button.B, function () {
    // This turns off an LED
    basic.showIcon(IconNames.No)
    pins.digitalWritePin(DigitalPin.P16, 0)
})
