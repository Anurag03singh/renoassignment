// Fallback in-memory data when MySQL is not available
export const fallbackSchools = [
  {
    id: 1,
    name: "Greenwood International School",
    address: "123 Education Avenue, Knowledge District",
    city: "Mumbai",
    state: "Maharashtra",
    contact: "9876543210",
    email_id: "info@greenwood.edu",
    image: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=800&h=600&fit=crop&crop=center",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: 2,
    name: "Sunrise Academy",
    address: "456 Learning Lane, Academic Zone",
    city: "Delhi",
    state: "Delhi",
    contact: "9876543211",
    email_id: "admissions@sunrise.edu",
    image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=800&h=600&fit=crop&crop=center",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: 3,
    name: "Excellence Public School",
    address: "789 Scholar Street, Education Hub",
    city: "Bangalore",
    state: "Karnataka",
    contact: "9876543212",
    email_id: "contact@excellence.edu",
    image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&h=600&fit=crop&crop=center",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  }
];

let nextId = 4;

export const fallbackOperations = {
  getAllSchools: () => {
    return fallbackSchools;
  },
  
  getSchoolById: (id) => {
    return fallbackSchools.find(school => school.id === parseInt(id));
  },
  
  createSchool: (schoolData) => {
    const newSchool = {
      id: nextId++,
      ...schoolData,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };
    fallbackSchools.push(newSchool);
    return newSchool;
  },
  
  updateSchool: (id, schoolData) => {
    const index = fallbackSchools.findIndex(school => school.id === parseInt(id));
    if (index !== -1) {
      fallbackSchools[index] = {
        ...fallbackSchools[index],
        ...schoolData,
        updated_at: new Date().toISOString()
      };
      return fallbackSchools[index];
    }
    return null;
  },
  
  deleteSchool: (id) => {
    const index = fallbackSchools.findIndex(school => school.id === parseInt(id));
    if (index !== -1) {
      return fallbackSchools.splice(index, 1)[0];
    }
    return null;
  }
};