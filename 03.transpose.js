function transpose(arr) {
  transpose = [];
  subArray = [];
  arr.forEach((a) => {
    console.log(a);
    len = a.length;
    i = 0;
    j = 0;
    while (i < a.length) {
      subArray[i][j] = arr[i][j];
    }
  });

  //   count = 1;
  //   for (let i = 0; i < size; i++) {
  //     mat[i] = [];
  //     for (let j = 0; j < size; j++) {
  //       mat[i][j] = count;
  //       count++;
  //     }
  //   }

  //   for(let i = 0; i < size; i++) {
  //     console.log(mat[i].toString().replaceAll(",", " "));
  //   }
}
transpose([
  [2, 9, 0],
  [7, 1, 5],
]);
