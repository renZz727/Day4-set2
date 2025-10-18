function matrix(size) {
  let mat = [];
  count = 1;
  for (let i = 0; i < size; i++) {
    mat[i] = [];
    for (let j = 0; j < size; j++) {
      mat[i][j] = count;
      count++;
    }
  }
  for (let i = 0; i < size; i++) {
    // if(i % 2 == 0) {
    //     console.log(mat[i].toString().replaceAll(",", " "));
    // }
    console.log(mat[i].toString().replaceAll(",", " "));
  }
}
matrix(3);
