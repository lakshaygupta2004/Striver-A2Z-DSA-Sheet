class Solution {
    printNumber(value) {
        console.log(value);
    }


    studentGrade(marks) {
        if (marks >= 90) console.log("Grade A");
        else if (marks >= 70) console.log("Grade B");
        else if (marks >= 50) console.log("Grade C");
        else if (marks >= 35) console.log("Grade D");
        else console.log("Fail");
        }


        whichWeekDay(day) {
            switch (day){
    
                case 1:
                console.log("Monday");
                break;
    
                case 2:
                console.log("Tuesday");
                break;
    
                case 3:
                console.log("Wednesday");
                break;
    
                case 4:
                console.log("Thurusday");
                break;
    
                case 5:
                console.log("Friday");
                break;
    
                case 6:
                console.log("Saturday");
                break;
    
                case 7:
                console.log("Sunday");
                break;
    
                default:
                console.log("Invalid");
            }
        }



}
const solution = new Solution();

// Example usage:
solution.printNumber(5); // Output: 5


solution.studentGrade(85); // Output: Grade B


solution.whichWeekDay(3); // Output: Wednesday


