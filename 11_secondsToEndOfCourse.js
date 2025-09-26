let secondsRemaining = 198221312;

const countdown = () => {
    if (secondsRemaining >= 0) {
        console.log(`Seconds remaining to the end of the course: ${secondsRemaining}`);
        secondsRemaining--;
    } else {
        clearInterval(timer);
        console.log("The course has ended!");
    }
}

const timer = setInterval(countdown, 1000);
