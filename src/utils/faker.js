const { faker: baseFaker } = require('@faker-js/faker');

const faker = baseFaker;

const fakeData = {
  person: {
    firstName: () => faker.name.firstName(),
    lastName: () => faker.name.lastName(),
    email: () => faker.internet.email(),
    phone: () => faker.phone.phoneNumber(),
  },
  address: {
    street: () => faker.address.streetAddress(),
    city: () => faker.address.city(),
    postcode: () => faker.address.zipCode(),
    country: () => faker.address.country(),
  },
  randomPassword: (length = 12) => faker.internet.password(length),
};

module.exports = { faker, fakeData };

