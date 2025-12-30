//Part 1
function delayedPromise(value, delay) {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(value);
      }, delay);
    });
  }

  const promises = [
    delayedPromise("Проміс 1", 2000),
    delayedPromise("Проміс 2", 1000),
    delayedPromise("Проміс 3", 3000),
    delayedPromise("Проміс 4", 1500),
    delayedPromise("Проміс 5", 2500),
  ];

  Promise.all(promises)
    .then((results) => {
      console.log("Усі проміси виконано:");
      console.log(results);
    })
    .catch((error) => {
      console.error("Помилка:", error);
    });
  
//Part 2

function randomDelay(value) {
    const delay = Math.floor(Math.random() * 4000) + 1000;
  
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(value);
      }, delay);
    });
  }

  const racePromises = [
    randomDelay("Значення 1"),
    randomDelay("Значення 2"),
    randomDelay("Значення 3"),
    randomDelay("Значення 4"),
    randomDelay("Значення 5"),
  ];

  Promise.race(racePromises)
    .then((fastestResult) => {
      console.log("Найшвидший проміс:", fastestResult);
    })
    .catch((error) => {
      console.error("Помилка:", error);
    });
  