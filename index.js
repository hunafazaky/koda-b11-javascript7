const callName = function(name, time) {
  return new Promise((resolve, reject) => {
    if (typeof name !== "string") reject("Name should be in string")
    if (typeof time !== "number") reject("Time should be in number")

    setTimeout(() => {
      resolve(name)
    }, time);
  })
}
callName("John", 1500)
.then((data) => {
  console.log(data)
  return callName("Ed", 2000)
}).then((data) => {
  console.log(data)
  return callName("Jane", 500)
}).then((data) => console.log(data))
.catch((err) => {
  console.log(err)
})