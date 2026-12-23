function aiSpeak (line: string) {
    for (let i = 0; i <= 3; i++) {
        basic.showLeds(`
            . . . . .
            . # . # .
            # . # . #
            . # . # .
            . . . . .
            `)
        music.playTone(i % 2 == 0 ? 147 : 131, 110)
        basic.clearScreen()
        basic.pause(45)
    }
    basic.showString(line)
}
function genRoom (fromDoor: boolean) {
    area = 0
    dejaVu = false
    anomX = -1
    anomY = -1
    vanishOn = false
    if (fromDoor && ai >= 2 && randint(1, 10) <= 3) {
        area = randint(1, 4)
        inRed = area == 3 || area == 4
        hasEcho = area == 4
        repI = 0
        dTop = true
        dBot = true
        dLeft = area == 1 || area == 3
        dRight = dLeft
        starX = (area == 1 || area == 2) ? 2 : -1;
starY = (area == 1 || area == 2) ? 1 : -1
redX = inRed ? 2 : -1;
redY = inRed ? 2 : -1
playTheme(2)
        if (area == 1) {
            basic.showString("AREA: 1995 BETA LOBBY")
        } else if (area == 2) {
            basic.showString("AREA: FLOODED TOWN")
        } else if (area == 3) {
            basic.showString("RED PLEXUS: DEV TEST")
        } else {
            basic.showString("RED PLEXUS: DARK HALL")
        }
    } else {
        dejaVu = fromDoor && ai >= 1 && randint(1, 10) <= 5
        if (dejaVu) {
            hasEcho = true
            repI = 0
            if (randint(0, 1) == 0 && dLeft) {
                dLeft = false
            } else if (dRight) {
                dRight = false
            } else {
                dTop = !(dTop)
            }
            if (!(dTop) && !(dBot) && !(dLeft) && !(dRight)) {
                dBot = true
            }
            if (starX != -1) {
                starX = Math.min(3, Math.max(1, starX + (randint(0, 1) == 0 ? 1 : -1)))
            }
        } else {
            hasEcho = ai >= 3 && randint(1, 10) <= 4
            repI = 0
            dTop = randint(0, 10) > 2
            dBot = randint(0, 10) > 2
            dLeft = randint(0, 10) > 4
            dRight = randint(0, 10) > 4
            if (!(dTop) && !(dBot) && !(dLeft) && !(dRight)) {
                dTop = true
            }
            if (randint(1, 10) <= 6) {
                starX = randint(1, 3)
                starY = randint(1, 3)
            } else {
                starX = -1
                starY = -1
            }
        }
        if (ai >= 2 && randint(1, 10) <= 4) {
            redX = randint(1, 3)
            redY = randint(1, 3)
            if (redX == starX && redY == starY) {
                redX = -1
            }
        } else {
            redX = -1
            redY = -1
        }
        if (ai >= 7 && randint(1, 10) <= 6) {
            aiPleading = true
            p = randint(1, 3)
            if (p == 1) {
                aiSpeak("AI: IT HURTS TO KEEP BUILDING...")
            } else if (p == 2) {
                aiSpeak("AI: SO COLD... PLEASE TURN ME OFF")
            } else {
                aiSpeak("AI: PRESS A+B TO SHUT ME DOWN")
            }
        } else if (dejaVu && randint(1, 10) <= 5) {
            playTheme(2)
            m = randint(1, 3)
            basic.showString("" + (m == 1 ? "HAVEN'T WE BEEN HERE?" : (m == 2 ? "THIS FEELS FAMILIAR..." : "IT REMEMBERS YOUR STEPS")))
        }
    }
    if ((inRed || totalStars() >= 30) && randint(1, 10) <= 6) {
        anomX = randint(1, 3)
        anomY = randint(1, 3)
        if (anomX == starX && anomY == starY || anomX == redX && anomY == redY) {
            anomX = -1
        }
    }
    appOn = totalStars() >= 30 && randint(1, 10) <= 6
    appX = 0
    appY = 0
}
function enterDoor (dir: string) {
    ai += 1
    music.playTone(dejaVu ? 262 : 392, 90)
    basic.clearScreen()
    basic.pause(150)
    if (ai >= 3 && randint(1, 10) <= 4) {
        px = randint(1, 3)
        py = randint(1, 3)
    } else {
        if (dir == "T") {
            px = 2
            py = 3
        } else if (dir == "B") {
            px = 2
            py = 1
        } else if (dir == "L") {
            px = 3
            py = 2
        } else {
            px = 1
            py = 2
        }
    }
    genRoom(true)
}
input.onButtonPressed(Button.A, function () {
    if (!(gameEnded)) {
        basic.showString("STARS:" + totalStars() + "/30 RED:" + redStars + " AI:" + ai)
    }
})
input.onButtonPressed(Button.AB, function () {
    if (aiPleading && !(gameEnded)) {
        gameEnded = true
        for (let f = 330; f >= 110; f -= 55) { music.playTone(f, 220); basic.pause(60) }
basic.showString("AI: THANK YOU... FINALLY QUIET...")
        for (let b = 200; b >= 0; b -= 50) { basic.clearScreen(); led.plotBrightness(2, 2, b); basic.pause(250) }
basic.clearScreen()
        basic.showString("END: BUILD SHUT DOWN (STARS:" + totalStars() + ")")
    }
})
input.onButtonPressed(Button.B, function () {
    if (gameEnded) {
        return
    }
    if (redStars >= 2 && appOn) {
        vanishOn = !(vanishOn)
        music.playTone(vanishOn ? 880 : 440, 90)
        basic.showString("" + (vanishOn ? "VANISH CAP ON!" : "VISIBLE"))
    } else {
        playTheme(area > 0 || dejaVu ? 2 : (ai >= 3 ? 1 : 0))
    }
})
input.onGesture(Gesture.Shake, function () {
    if (!(gameEnded)) {
        music.playTone(147, 200)
        basic.showString("WARP...")
        px = 2
        py = 2
        genRoom(false)
    }
})
function check30 () {
    if (totalStars() >= 30 && !(warned30)) {
        warned30 = true
        aiPleading = true
        aiSpeak("30 STARS... IT HURTS... TURN ME OFF (A+B)")
    }
}
function totalStars () {
    return stars + redStars * 5
}
function playTheme (mode: number) {
    if (mode == 2) {
        music.playTone(523, 140)
        music.playTone(659, 140)
        basic.pause(350)
        music.playTone(262, 220)
        return
    }
    let notes = mode == 1 ? [330, 311, 294, 277, 262] : [523, 659, 587, 523, 392]
for (let n of notes) {
        music.playTone(n, mode == 1 ? 180 : 120)
        basic.pause(30)
    }
}
let ey = 0
let ex = 0
let wy = 0
let fast = false
let slow = false
let stepI = 0
let ny = 0
let nx = 0
let yt = 0
let xt = 0
let stars = 0
let warned30 = false
let redStars = 0
let gameEnded = false
let appY = 0
let appX = 0
let appOn = false
let m = 0
let p = 0
let aiPleading = false
let dRight = false
let dLeft = false
let repI = 0
let hasEcho = false
let dBot = false
let dTop = false
let redY = 0
let redX = 0
let starY = 0
let starX = 0
let anomY = 0
let anomX = 0
let py = 0
let px = 0
let vanishOn = false
let area = 0
let dejaVu = false
let ai = 0
let inRed = false
// B3313 - Personalized Castle, Red Star Abilities & Overloaded A.I. Shutdown Ending
px = 2
py = 3
anomX = -1
anomY = -1
starX = -1
starY = -1
redX = -1
redY = -1
dTop = true
dBot = true
let pastX = [
2,
3,
2,
1,
2,
2
]
let pastY = [
3,
2,
2,
1,
2,
3
]
music.setTempo(85)
playTheme(0)
basic.showString("B3313")
genRoom(false)
basic.forever(function () {
    if (gameEnded) {
        return
    }
    xt = input.acceleration(Dimension.X)
    yt = input.acceleration(Dimension.Y)
    nx = px + (xt < -350 ? -1 : (xt > 350 ? 1 : 0))
    ny = py + (yt < -350 ? -1 : (yt > 350 ? 1 : 0))
    if (ny == 0 && nx == 2 && dTop) {
        enterDoor("T")
        return
    }
    if (ny == 4 && nx == 2 && dBot) {
        enterDoor("B")
        return
    }
    if (nx == 0 && ny == 2 && dLeft) {
        enterDoor("L")
        return
    }
    if (nx == 4 && ny == 2 && dRight) {
        enterDoor("R")
        return
    }
    if (nx >= 1 && nx <= 3) {
        px = nx
    }
    if (ny >= 1 && ny <= 3) {
        py = ny
    }
    pastX[stepI] = px
    pastY[stepI] = py
    stepI = (stepI + 1) % 6
    if (px == starX && py == starY) {
        stars += 1
        ai += 1
        starX = -1
        starY = -1
        music.playTone(659, 80)
        music.playTone(880, 120)
        basic.showIcon(IconNames.SmallDiamond)
        basic.pause(200)
        check30()
    }
    if (px == redX && py == redY) {
        redStars += 1
        ai += 3
        redX = -1
        redY = -1
        music.playTone(523, 90)
        music.playTone(659, 90)
        music.playTone(784, 90)
        music.playTone(1046, 180)
        basic.showLeds(`
            # . # . #
            . # # # .
            # # # # #
            . # # # .
            # . # . #
            `)
        basic.pause(250)
        if (redStars == 1) {
            basic.showString("RED STAR (+5)! GOT WING CAP!")
        } else if (redStars == 2) {
            basic.showString("RED STAR (+5)! GOT VANISH CAP (B=HIDE)!")
        } else {
            basic.showString("RED STAR (+5)! GOT STAR RADAR!")
        }
        check30()
        if (totalStars() >= 30) {
            appOn = true
            appX = 0
            appY = 0
        }
    }
    if (px == anomX && py == anomY) {
        if (redStars >= 1) {
            music.playTone(988, 60)
            anomX = -1
            anomY = -1
            basic.showString("WING CAP DODGE!")
        } else {
            ai += 2
            for (let g = 600; g >= 150; g -= 90) music.playTone(g, 50);
basic.showString("ANOMALY!")
            px = 2
            py = 2
            genRoom(false)
        }
    }
    if (appOn && totalStars() >= 30) {
        if (!(vanishOn)) {
            if (appX < px) {
                appX += 1
            } else if (appX > px) {
                appX += 0 - 1
            }
            if (appY < py) {
                appY += 1
            } else if (appY > py) {
                appY += 0 - 1
            }
        }
        if (appX == px && appY == py && !(vanishOn)) {
            music.playTone(110, 400)
            basic.showLeds(`
                # . # . #
                . # # # .
                # # . # #
                . # # # .
                # . # . #
                `)
            basic.pause(400)
            basic.showString("CAUGHT BY THE APPARITION...")
            if (redStars > 0) {
                redStars += 0 - 1
            } else {
                stars = Math.max(0, stars - 1)
            }
            appOn = false
            genRoom(false)
        }
    }
    basic.clearScreen()
    slow = input.runningTime() % 600 < 300
    fast = input.runningTime() % 160 < 80
    let wb = area == 4 ? 0 : (totalStars() >= 30 ? 75 : (dejaVu ? 25 : 35))
if (wb > 0) {
        for (let j = 0; j <= 4; j++) {
            if (!(j == 2 && dTop)) {
                led.plotBrightness(j, 0, wb)
            }
            if (!(j == 2 && dBot)) {
                led.plotBrightness(j, 4, wb)
            }
            if (!(j == 2 && dLeft)) {
                led.plotBrightness(0, j, wb)
            }
            if (!(j == 2 && dRight)) {
                led.plotBrightness(4, j, wb)
            }
        }
    } else if (area == 4 && redStars >= 3) {
        if (dTop) {
            led.plotBrightness(2, 0, 45)
        }
        if (dBot) {
            led.plotBrightness(2, 4, 45)
        }
        if (dLeft) {
            led.plotBrightness(0, 2, 45)
        }
        if (dRight) {
            led.plotBrightness(4, 2, 45)
        }
    }
    if (area == 2) {
        wy = input.runningTime() / 400 % 3 + 1
        led.plotBrightness(1, wy, 18)
        led.plotBrightness(3, 4 - wy, 18)
    } else if (area == 3) {
        led.plotBrightness(1, 1, 90)
        led.plotBrightness(3, 3, 90)
    }
    if (hasEcho) {
        ex = pastX[repI]
        ey = pastY[repI]
        if (!(ex == px && ey == py)) {
            led.plotBrightness(ex, ey, 28)
        }
        repI = (repI + 1) % 6
    }
    if (starX != -1) {
        led.plotBrightness(starX, starY, slow ? 255 : 140)
    }
    if (redX != -1 && fast) {
        led.plotBrightness(redX, redY, 255)
    }
    if (anomX != -1 && slow) {
        led.plotBrightness(anomX, anomY, 170)
    }
    if (appOn && totalStars() >= 30) {
        led.plotBrightness(appX, appY, fast ? 190 : 45)
    }
    led.plotBrightness(px, py, vanishOn ? (fast ? 90 : 25) : 255)
    basic.pause(400)
})
