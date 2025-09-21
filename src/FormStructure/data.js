export const formJsStructure ={
  "title": "User Registration",
  "sections": [
    {
      "name": "Personal Information",
      "fields": [
        {
          "name": "firstName",
          "label": "First Name",
          "type": "text",
          "required": true
        },
        {
          "name": "lastName",
          "label": "Last Name",
          "type": "text",
          "required": true
        },
        {
          "name": "dob",
          "label": "Date of Birth",
          "type": "date",
          "required": false
        },
        {
          "name": "gender",
          "label": "Gender",
          "type": "select",
          "options": ["Male", "Female", "Other"],
          "required": true
        }
      ]
    },
    {
      "name": "Contact Information",
      "fields": [
        {
          "name": "email",
          "label": "Email Address",
          "type": "email",
          "required": true,
          "validation": {
            "pattern": "^\\S+@\\S+\\.\\S+$",
            "message": "Invalid email format"
          }
        },
        {
          "name": "phone",
          "label": "Phone Number",
          "type": "tel",
          "required": false
        },
        {
          "name": "address",
          "label": "Address",
          "type": "textarea",
          "required": false
        }
      ]
    },
    {
      "name": "Account Settings",
      "fields": [
        {
          "name": "username",
          "label": "Username",
          "type": "text",
          "required": true,
          "validation": {
            "minLength": 4,
            "maxLength": 20
          }
        },
        {
          "name": "password",
          "label": "Password",
          "type": "password",
          "required": true,
          "validation": {
            "minLength": 8,
            "message": "Password must be at least 8 characters"
          }
        },
        {
          "name": "confirmPassword",
          "label": "Confirm Password",
          "type": "password",
          "required": true
        },
        {
          "name": "subscribe",
          "label": "Subscribe to Newsletter",
          "type": "checkbox",
          "required": false
        }
      ]
    }
  ]
}
