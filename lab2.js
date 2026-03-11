function checkEvenOdd() {
  let a = prompt("Nhập số:");
  if (a % 2 == 0) {
    document.writeln(`${a} là số chẵn`);
  } else {
    document.writeln(`${a} là số lẻ`);
  }
}

function multiplicationTable() {
  for (i = 2; i < 9; i++) {
    for (j = 1; j <= 10; j++) {
      document.writeln(i + "x" + j + "=" + i * j + "<br>");
    }
  }
}

function salary() {
  let position = prompt("Nhập vào chức vụ (intern/staff/senior/manager): ");
  let actualWorkday = Number(prompt("Số ngày công:"));
  let basicSalary = 5000000;
  let standardWorkday = 24;
  let salaryCoefficient;

  switch (position) {
    case "intern":
      salaryCoefficient = 1.0;
      break;

    case "staff":
      salaryCoefficient = 1.5;
      break;

    case "senior":
      salaryCoefficient = 2.0;
      break;

    case "manager":
      salaryCoefficient = 3.0;
      break;
    default:
      document.writeln("Vui lòng nhập đúng chức vụ đã gợi ý");
      return;
  }

  let salary =
    (salaryCoefficient * actualWorkday * basicSalary) / standardWorkday;
  document.writeln("Với " + position + " mức lương nhận được là: " + salary);
}
