// Local data source for the directory. No backend or database is used.

export const DEPARTMENTS = ['Development', 'Testing', 'HR', 'Management'];

// The filter options are "All" plus every department.
export const FILTER_OPTIONS = ['All', ...DEPARTMENTS];

export const initialEmployees = [
  {
    id: 'EMP-101',
    name: 'Aarav Sharma',
    designation: 'Senior Frontend Developer',
    department: 'Development',
    email: 'aarav.sharma@company.com',
    image: '',
  },
  {
    id: 'EMP-102',
    name: 'Priya Nair',
    designation: 'Backend Developer',
    department: 'Development',
    email: 'priya.nair@company.com',
    image: '',
  },
  {
    id: 'EMP-103',
    name: 'Rohan Mehta',
    designation: 'QA Engineer',
    department: 'Testing',
    email: 'rohan.mehta@company.com',
    image: '',
  },
  {
    id: 'EMP-104',
    name: 'Sneha Kulkarni',
    designation: 'Automation Test Lead',
    department: 'Testing',
    email: 'sneha.kulkarni@company.com',
    image: '',
  },
  {
    id: 'EMP-105',
    name: 'Kavya Iyer',
    designation: 'HR Business Partner',
    department: 'HR',
    email: 'kavya.iyer@company.com',
    image: '',
  },
  {
    id: 'EMP-106',
    name: 'Vikram Rao',
    designation: 'Technical Lead',
    department: 'Development',
    email: 'vikram.rao@company.com',
    image: '',
  },
];
