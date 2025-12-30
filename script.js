const boxesElement = document.querySelectorAll(".button");

const boxes = [
  {
    id: 1,
    img: "./img/snow-globe.png",
  },
  {
    id: 1,
    img: "./img/snow-globe.png",
  },
  {
    id: 2,
    img: "./img/snowflake.png",
  },
  {
    id: 2,
    img: "./img/snowflake.png",
  },
];

let twoBoxes = [];

for (let i = 0; i < boxesElement.length; i++) {
  const boxElement = boxesElement[i];

  boxElement.addEventListener("click", () => {
    box = boxes[i];
    twoBoxes.push(box.img);

    console.log(twoBoxes);
    if (twoBoxes.length === 2) {
      if (box.id == boxElement) {
        twoBoxes[0].classList.add(box.img);
        twoBoxes[1].classList.add(box.img);
      }
      twoBoxes = [];
    }
  });
}
