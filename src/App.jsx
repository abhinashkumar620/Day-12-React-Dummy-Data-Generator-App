import React, { useState } from "react";
import { Button, Card, Form, InputNumber, Select, Tooltip } from "antd";
import { CopyOutlined } from "@ant-design/icons";
import { faker } from "@faker-js/faker";

const App = () => {
  const [loder, setLoder] = useState("");

  const generateUser = () => {
    const gender = faker.helpers.arrayElement(["Male", "Female"]);
    const fullName = faker.person.fullName({ sex: gender });
    const [firstName, lastName = ""] = fullName.split(" ");
    const email = faker.internet.email({ firstName, lastName });

    return {
      id: parseInt(faker.string.numeric(2)),
      fullName,
      email,
      mobile: faker.phone.number({ style: "international" }),
      url_person: faker.image.personPortrait(),
      photo: faker.image.urlPicsumPhotos(),
      gender,
      address: faker.location.streetAddress({ useFullAddress: true }),
      city: faker.location.city(),
      state: faker.location.state(),
      country: faker.location.country(),
      pincode: faker.location.zipCode(),
    };
  };

  const generateEmployees = () => {
    const gender = faker.helpers.arrayElement(["Male", "Female"]);
    const fullName = faker.person.fullName({ sex: gender });
    const [firstName, lastName = ""] = fullName.split(" ");
    const email = faker.internet.email({ firstName, lastName });

    const employeeCode = `EMP-${faker.string.numeric(4)}`;
    const dob = faker.date
      .birthdate({ min: 25, max: 60, mode: "age" })
      .toISOString()
      .split("T")[0];
    const dateOfJoining = faker.date.past(10).toISOString().split("T")[0];
    const salary = faker.number.int({ min: 15000, max: 100000 });

    const positions = [
      "Software Engineer",
      "Senior Developer",
      "Manager",
      "HR Executive",
      "Product Owner",
      "QA Tester",
    ];
    const departments = [
      "Engineering",
      "Human Resources",
      "Product",
      "Quality Assurance",
      "Sales",
      "Marketing",
    ];

    return {
      id: parseInt(faker.string.numeric(3)),
      fullName,
      email,
      phone: faker.phone.number({ style: "international" }),
      gender,
      dob,
      position: faker.helpers.arrayElement(positions),
      department: faker.helpers.arrayElement(departments),
      employeeCode,
      dateOfJoining,
      salary,
      managerName: faker.person.fullName(),
      workLocation: faker.location.city(),
      photo_User: faker.image.personPortrait({ sex: gender.toLowerCase() }),
      address: faker.location.streetAddress({ useFullAddress: true }),
      city: faker.location.city(),
      state: faker.location.state(),
      country: faker.location.country(),
      pincode: faker.location.zipCode(),
    };
  };

  const generateProducts = () => {
    const categories = [
      "Electronics",
      "Fashion",
      "Home & Kitchen",
      "Books",
      "Sports",
      "Beauty",
      "Toys",
      "Automotive",
      "Grocery",
    ];
    const brands = [
      "Samsung",
      "Apple",
      "Sony",
      "Nike",
      "Adidas",
      "Philips",
      "LG",
      "Dell",
      "Puma",
      "Asus",
    ];

    const imageCategories = {
      Electronics: "technology",
      Fashion: "fashion",
      "Home & Kitchen": "business",
      Books: "education",
      Sports: "sports",
      Beauty: "people",
      Toys: "people",
      Automotive: "transport",
      Grocery: "food",
    };

    const category = faker.helpers.arrayElement(categories);
    const brand = faker.helpers.arrayElement(brands);
    const productName = faker.commerce.productName();
    const price = faker.commerce.price({ min: 100, max: 100000, dec: 0 });
    const discount = faker.number.int({ min: 0, max: 50 });
    const finalPrice = Math.round(price - (price * discount) / 100);
    const stock = faker.number.int({ min: 0, max: 1000 });
    const rating = faker.number.float({ min: 1, max: 5, precision: 0.1 });
    const reviews = faker.number.int({ min: 0, max: 1000 });
    const productId = `PRD-${faker.string.alphanumeric({
      length: 6,
      casing: "upper",
    })}`;

    const imageCategory = imageCategories[category] || "business";

    return {
      id: parseInt(faker.string.numeric(5)),
      productId,
      name: productName,
      brand,
      category,
      description: faker.commerce.productDescription(),
      price: parseInt(price),
      discountPercentage: discount,
      finalPrice,
      inStock: stock,
      rating,
      reviews,
      product_img: faker.image.urlLoremFlickr({ category: "product" }),
      image: faker.image.urlLoremFlickr({ category: imageCategory }),
      addedOn: faker.date.past({ years: 2 }).toISOString().split("T")[0],
      isAvailable: stock > 0,
    };
  };

  const generatePayments = () => {
    const paymentMethods = [
      "Credit Card",
      "Debit Card",
      "UPI",
      "Net Banking",
      "Wallet",
      "Cash on Delivery",
    ];
    const paymentStatus = ["Success", "Failed", "Pending", "Refunded"];
    const method = faker.helpers.arrayElement(paymentMethods);
    const status = faker.helpers.arrayElement(paymentStatus);
    const transactionDate = faker.date.past({ years: 2 }).toISOString();
    const amount = faker.number.int({ min: 100, max: 100000 });
    const transactionId = `PAY-${faker.string.alphanumeric({
      length: 8,
      casing: "upper",
    })}`;
    const payerName = faker.person.fullName();
    const payerEmail = faker.internet.email({
      firstName: payerName.split(" ")[0],
    });

    return {
      id: parseInt(faker.string.numeric(6)),
      transactionId,
      payerName,
      payerEmail,
      paymentMethod: method,
      paymentStatus: status,
      amount,
      currency: "INR",
      transactionDate,
      remarks:
        status === "Refunded" ? "Amount refunded to original source" : "",
      isSuccessful: status === "Success",
    };
  };

  const generateData = (values) => {
    const tmp = [];
    for (let i = 0; i < values.Number; i++) {
      if (values.data === "User") tmp.push(generateUser());
      if (values.data === "Employees") tmp.push(generateEmployees());
      if (values.data === "Products") tmp.push(generateProducts());
      if (values.data === "Payments") tmp.push(generatePayments());
    }
    setLoder(JSON.stringify(tmp, null, 2));
  };

  const onCopy = () => {
    navigator.clipboard.writeText(loder);
  };


  return (
    <div className="bg-gray-50 min-h-screen py-6 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto space-y-10">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-800">
            Dummy Data Generator
          </h2>
          <p className="text-sm text-gray-500">
            Generate fake data for testing purposes
          </p>
        </div>

        {/* Form Card */}
        <Card>
          <Form
            layout="vertical"
            onFinish={generateData}
            initialValues={{ data: "User", Number: 10 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-4"
          >
            <Form.Item
              label="Choose Data"
              name="data"
              rules={[{ required: true }]}
            >
              <Select size="large" placeholder="Choose data">
                <Select.Option value="User">User</Select.Option>
                <Select.Option value="Employees">Employees</Select.Option>
                <Select.Option value="Products">Products</Select.Option>
                <Select.Option value="Payments">Payments</Select.Option>
              </Select>
            </Form.Item>

            <Form.Item
              label="Number of Data"
              name="Number"
              rules={[{ required: true }]}
            >
              <InputNumber
                size="large"
                placeholder="Enter Number"
                className="w-full"
                max={100}
              />
            </Form.Item>

            <Form.Item className="flex items-end">
              <Button
                htmlType="submit"
                size="large"
                type="primary"
                className="!bg-red-600 w-full md:w-auto hover:scale-105 transition-transform"
              >
                Generate
              </Button>
            </Form.Item>
          </Form>
        </Card>

        {/* Output Card */}
        <Card
          className="overflow-hidden"
          title="Generated Data"
          extra={
            <Tooltip title="Copy data">
              <CopyOutlined
                onClick={onCopy}
                className="cursor-pointer text-lg"
              />
            </Tooltip>
          }
        >
          <div className="max-h-[400px] overflow-auto bg-gray-100 p-4 rounded text-sm font-mono">
            <pre className="whitespace-pre-wrap">
              {loder || "No data generated yet."}
            </pre>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default App;
