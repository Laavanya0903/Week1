function getGrade(marks)
{
    switch(true)
    {
        case(marks >=90):
        console.log("Grade A")
        break
        case(marks >=80):
        console.log("Grade B")
        break
        case(marks >=70):
        console.log("Grade C")
        break
        case(marks >=60):
        console.log("Grade D")
        break
        case(marks <=59):
        console.log("Grade F")
    }
    }
    getGrade(97)
    getGrade(45)
    getGrade(80)