let score=100
if (score >= 90) {console.log("A");}
else if (score >= 80) {console.log("B");}
else if (score >= 70) {console.log("C");}
else if (score >= 60) {console.log("D");}
else console.log("below C");
switch (true) { case score >= 80: console.log("Good job");break;
    case score >= 70:
        console.log("satisfactory"); break;
        default:console.log("Needs work");}
        let result = score >= 60? "passed" : "not passed";
        console.log(result);