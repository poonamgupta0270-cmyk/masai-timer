// timer.js

// 1) timer function that waits for "duration" milliseconds
//    then calls the callback function
function timer(duration, onComplete) {
  console.log(`Timer started for ${duration} ms...`);

  setTimeout(() => {
    onComplete(`Timer of ${duration} ms finished`);
  }, duration);
}

// 2) Use the timer with a callback
timer(2000, function(message) {
  console.log(message);
});
