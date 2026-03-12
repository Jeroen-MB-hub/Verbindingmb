input.onButtonPressed(Button.A, function () {
    radio.sendString("Hallo daar")
})
radio.onReceivedString(function (receivedString) {
    basic.showString(receivedString)
})
radio.setGroup(125)
