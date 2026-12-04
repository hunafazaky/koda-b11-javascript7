const callName = function(name, time) {
  return new Promise((resolve, reject) => {
    if (typeof name !== "string") return reject("Name should be in string")
    if (typeof time !== "number") return reject("Time should be in number")

    setTimeout(() => {
      resolve(name)
    }, time);
  })
}

async function main() {
  const john = await callName("John", 1500)
  console.log(john)
  const ed = await callName("Ed", "2000")
  console.log(ed)
  const jane = await callName("Jane", 500)
  console.log(jane)
}

try {
  await main()
} catch (err) {
  console.log(err)
}
