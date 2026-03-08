controller.B.onEvent(ControllerButtonEvent.Pressed, function () {
    music.stopAllSounds()
    game.gameOver(false)
    game.setGameOverEffect(false, effects.clouds)
})
controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    music.stopAllSounds()
    game.gameOver(true)
    game.setGameOverEffect(true, effects.confetti)
})
forever(function () {
    music.play(music.createSong(hex`0078000408020202001c000c960064006d019001000478002c010000640032000000000a0600050d000000040008191b1d1e2225292c05001c000f0a006400f4010a00000400000000000000000000000000000000020f00040008000324292c08000c00022429`), music.PlaybackMode.UntilDone)
})
