const names = ['sajid', 'mamun', 'kamal', 'jubayer al shikder', 'chinku the big ostad'];

function bestfriend() {
  let max = 0;
  for (let i = 1; i < names.length; i++) {
    if (names[i].length > names[max].length) {
      max = i;
    }
  }
  console.log('Best friend :',names[max]);
}

bestfriend();
