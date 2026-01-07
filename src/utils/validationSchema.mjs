export const createUserValidationSchema = {
    name : {
        notEmpty : {
            errorMessage : "Name must not be Empty"
        },
        isLength : {
            options : {min: 3, max: 12},
            errorMessage: "The name must be b/w 3 and 12 chars"
        }
    
    },
    aka : {
        notEmpty: {
            errorMessage :"Aka must not be empty"
        },
         isLength : {
            options : {min: 3, max: 12},
            errorMessage: "aka must be b/w 3 and 12 chars"
        }
    }
}