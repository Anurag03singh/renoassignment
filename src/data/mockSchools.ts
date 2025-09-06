export interface School {
  id: number;
  name: string;
  address: string;
  city: string;
  state: string;
  contact: string;
  email_id: string;
  image: string;
}

export const mockSchools: School[] = [
  {
    id: 1,
    name: "Greenwood International School",
    address: "123 Education Avenue, Knowledge District",
    city: "Mumbai",
    state: "Maharashtra",
    contact: "9876543210",
    email_id: "info@greenwood.edu",
    image: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=800&h=600&fit=crop&crop=center"
  },
  {
    id: 2,
    name: "Sunrise Academy",
    address: "456 Learning Lane, Academic Zone",
    city: "Delhi",
    state: "Delhi",
    contact: "9876543211",
    email_id: "admissions@sunrise.edu",
    image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=800&h=600&fit=crop&crop=center"
  },
  {
    id: 3,
    name: "Excellence Public School",
    address: "789 Scholar Street, Education Hub",
    city: "Bangalore",
    state: "Karnataka",
    contact: "9876543212",
    email_id: "contact@excellence.edu",
    image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&h=600&fit=crop&crop=center"
  },
  {
    id: 4,
    name: "Royal Heritage School",
    address: "321 Heritage Road, Cultural District",
    city: "Jaipur",
    state: "Rajasthan",
    contact: "9876543213",
    email_id: "info@royalheritage.edu",
    image: "https://images.unsplash.com/photo-1497486751825-1233686d5d80?w=800&h=600&fit=crop&crop=center"
  },
  {
    id: 5,
    name: "Bright Future International",
    address: "654 Future Boulevard, Innovation Park",
    city: "Hyderabad",
    state: "Telangana",
    contact: "9876543214",
    email_id: "admissions@brightfuture.edu",
    image: "https://images.unsplash.com/photo-1571260899304-425eee4c7efc?w=800&h=600&fit=crop&crop=center"
  },
  {
    id: 6,
    name: "Coastal Academy",
    address: "987 Seaside Avenue, Marine Drive",
    city: "Chennai",
    state: "Tamil Nadu",
    contact: "9876543215",
    email_id: "info@coastal.edu",
    image: "https://images.unsplash.com/photo-1541829070764-84a7d30dd3f3?w=800&h=600&fit=crop&crop=center"
  }
];