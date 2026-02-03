let profiledata = {
    profileinfo : {
name : "Anish",
title : "Bank Management System",
email : "anishthapa696969@gmail.com",
address : "swoyambhu",
phone : "9749711785",
bio : "Very Talent project"


    },

    education : {
        id : "1",
degree : "Master in CyberSecurity",
year : "2027",
description : "I Love problem solving skills ",
institution : "Anish Pvt .LTD"


    },

    project : {
id : "1",
projectname : "Bank Management System",
technology : "Java",
description : "Very good project"
    },

    hobbies : {
id : "1",
name : "DSA ",
description : " I love exploring new Problems ",
icon : "DSA "

    }
    
}


export const mockApi = {
    get profiledata(){
return {...profiledata};
    }

}