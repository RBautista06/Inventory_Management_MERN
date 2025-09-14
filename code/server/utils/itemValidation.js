import { checkSchema } from "express-validator";

export const itemValidationSchema = checkSchema({
  name: {
    isLength: {
      options: { min: 5, max: 40 },
      errorMessage:
        "Item Name must be minumum of 10 characters and maximum of 40 characters",
    },
    notEmpty: {
      errorMessage: "Item name cannot be empty",
    },
    isString: {
      errorMessage: "Item must be a String",
    },
    trim: true,
  },
  price: {
    isNumeric: {
      errorMessage: "Price must be a Number",
    },
    notEmpty: {
      errorMessage: "Price cannot be empty",
    },
  },
});
export const itemPatchValidationSchema = checkSchema({
  name: {
    optional: { options: { nullable: true } }, // to jsut check it if it is in the req
    isLength: {
      options: { min: 5, max: 50 },
    },
    isString: {
      errorMessage: "Item must be a String",
    },
    trim: true,
  },
  price: {
    optional: { options: { nullable: true } },
    isNumeric: {
      errorMessage: "Price must be a Number",
    },
  },
});
