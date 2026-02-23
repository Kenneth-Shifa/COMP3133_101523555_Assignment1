const bcrypt = require('bcryptjs');
const User = require('../models/User');
const Employee = require('../models/Employee');
const { generateToken } = require('../utils/auth');
const {
  signupValidation,
  loginValidation,
  employeeValidation,
  updateEmployeeValidation,
  runValidationOnObject,
} = require('../utils/validation');

const formatUser = (user) => {
  const obj = user.toObject();
  delete obj.password;
  return {
    ...obj,
    created_at: (user.created_at || user.createdAt)?.toISOString?.() || new Date().toISOString(),
    updated_at: (user.updated_at || user.updatedAt)?.toISOString?.() || new Date().toISOString(),
  };
};

const formatEmployee = (emp) => ({
  ...emp.toObject(),
  _id: emp._id.toString(),
  date_of_joining: emp.date_of_joining?.toISOString?.() || emp.date_of_joining,
  created_at: (emp.created_at || emp.createdAt)?.toISOString?.() || new Date().toISOString(),
  updated_at: (emp.updated_at || emp.updatedAt)?.toISOString?.() || new Date().toISOString(),
});

const resolvers = {
  Query: {
    login: async (_, { input }, context) => {
      const errors = await runValidationOnObject(loginValidation, input);
      if (errors) {
        throw new Error(JSON.stringify({ code: 'VALIDATION_ERROR', errors }));
      }
      const { usernameOrEmail, password } = input;
      const isEmail = usernameOrEmail.includes('@');
      const user = await User.findOne(
        isEmail ? { email: usernameOrEmail } : { username: usernameOrEmail }
      );
      if (!user) {
        throw new Error(JSON.stringify({ code: 'AUTH_FAILED', message: 'Invalid username/email or password' }));
      }
      const match = await bcrypt.compare(password, user.password);
      if (!match) {
        throw new Error(JSON.stringify({ code: 'AUTH_FAILED', message: 'Invalid username/email or password' }));
      }
      const token = generateToken(user._id.toString());
      return {
        user: formatUser(user),
        token,
        message: 'Login successful',
      };
    },

    getAllEmployees: async (_, __, context) => {
      const employees = await Employee.find().sort({ created_at: -1 });
      return employees.map(formatEmployee);
    },

    getEmployeeByEid: async (_, { eid }, context) => {
      const employee = await Employee.findById(eid);
      if (!employee) {
        throw new Error(JSON.stringify({ code: 'NOT_FOUND', message: 'Employee not found' }));
      }
      return formatEmployee(employee);
    },

    getEmployeesByDesignationOrDepartment: async (_, { designation, department }, context) => {
      const filter = {};
      if (designation) filter.designation = new RegExp(designation, 'i');
      if (department) filter.department = new RegExp(department, 'i');
      const employees = await Employee.find(filter).sort({ created_at: -1 });
      return employees.map(formatEmployee);
    },
  },

  Mutation: {
    signup: async (_, { input }, context) => {
      const errors = await runValidationOnObject(signupValidation, input);
      if (errors) {
        throw new Error(JSON.stringify({ code: 'VALIDATION_ERROR', errors }));
      }
      const { username, email, password } = input;
      const existing = await User.findOne({ $or: [{ username }, { email }] });
      if (existing) {
        throw new Error(
          JSON.stringify({ code: 'CONFLICT', message: 'Username or email already exists' })
        );
      }
      const hashed = await bcrypt.hash(password, 10);
      const user = await User.create({ username, email, password: hashed });
      const token = generateToken(user._id.toString());
      return {
        user: formatUser(user),
        token,
        message: 'Account created successfully',
      };
    },

    addEmployee: async (_, { input }, context) => {
      const errors = await runValidationOnObject(employeeValidation, input);
      if (errors) {
        throw new Error(JSON.stringify({ code: 'VALIDATION_ERROR', errors }));
      }
      const existing = await Employee.findOne({ email: input.email });
      if (existing) {
        throw new Error(JSON.stringify({ code: 'CONFLICT', message: 'Employee with this email already exists' }));
      }
      const employee = await Employee.create({
        ...input,
        date_of_joining: new Date(input.date_of_joining),
      });
      return formatEmployee(employee);
    },

    updateEmployee: async (_, { eid, input }, context) => {
      const errors = await runValidationOnObject(updateEmployeeValidation, input);
      if (errors) {
        throw new Error(JSON.stringify({ code: 'VALIDATION_ERROR', errors }));
      }
      const employee = await Employee.findById(eid);
      if (!employee) {
        throw new Error(JSON.stringify({ code: 'NOT_FOUND', message: 'Employee not found' }));
      }
      if (input.email && input.email !== employee.email) {
        const existing = await Employee.findOne({ email: input.email });
        if (existing) {
          throw new Error(JSON.stringify({ code: 'CONFLICT', message: 'Another employee with this email exists' }));
        }
      }
      const update = { ...input };
      if (update.date_of_joining) update.date_of_joining = new Date(update.date_of_joining);
      const updated = await Employee.findByIdAndUpdate(eid, update, { new: true, runValidators: true });
      return formatEmployee(updated);
    },

    deleteEmployee: async (_, { eid }, context) => {
      const employee = await Employee.findByIdAndDelete(eid);
      if (!employee) {
        throw new Error(JSON.stringify({ code: 'NOT_FOUND', message: 'Employee not found' }));
      }
      return { success: true, message: 'Employee deleted successfully' };
    },
  },
};

module.exports = resolvers;
