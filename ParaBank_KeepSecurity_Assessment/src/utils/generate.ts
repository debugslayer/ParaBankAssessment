import { faker } from "@faker-js/faker";


export const generate = {
  payee() {
    return {
      name: faker.person.fullName(),
      street: faker.location.streetAddress(),
      city: faker.location.city(),
      state: faker.location.state(),
      zip: faker.location.zipCode(),
      phone: faker.phone.number(),
    };
  },

 
  amount(min = 10, max = 50) {
    const raw = faker.number.float({
      min,
      max,
      fractionDigits: 2,
    });
    return raw.toFixed(2);
  },

  /**
   * Short numeric account number, easier to validate visually.
   */
  accountNumber() {
    return faker.number
      .int({
        min: 10000,
        max: 99999,
      })
      .toString();
  },

  loan() {
    const loanAmount = faker.number.float({
      min: 1,
      max: 5,
      fractionDigits: 2,
    });
  
    const downPayment = faker.number.float({
      min: 1,
      max: 5,
      fractionDigits: 2,
    });
  
    return {
      amount: loanAmount.toFixed(2),
      down: downPayment.toFixed(2),
    };
  }
  
  
  
  
};
