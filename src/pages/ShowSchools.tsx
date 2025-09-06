import { useState, useEffect } from "react";
import Navigation from "@/components/Navigation";
import SchoolCard from "@/components/SchoolCard";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, Filter, Grid3X3, List, School, Plus, Loader2 } from "lucide-react";
import heroImage from "@/assets/hero-school.jpg";
import { apiService, type School as SchoolType } from "@/services/api";
import { useToast } from "@/hooks/use-toast";

const ShowSchools = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedState, setSelectedState] = useState("all");
  const [schools, setSchools] = useState<SchoolType[]>([]);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  // Fetch schools from API
  useEffect(() => {
    const fetchSchools = async () => {
      try {
        setLoading(true);
        const response = await apiService.getAllSchools();
        
        if (response.success && response.data) {
          setSchools(response.data);
        } else {
          throw new Error(response.message || 'Failed to fetch schools');
        }
      } catch (error) {
        console.error('Error fetching schools:', error);
        toast({
          title: "Error Loading Schools",
          description: "Failed to load schools from database. Please try again.",
          variant: "destructive",
        });
        // Fallback to empty array
        setSchools([]);
      } finally {
        setLoading(false);
      }
    };

    fetchSchools();
  }, [toast]);

  const filteredSchools = schools.filter((school) => {
    const matchesSearch = school.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         school.city.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         school.address.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesState = selectedState === "all" || school.state === selectedState;
    return matchesSearch && matchesState;
  });

  const uniqueStates = Array.from(new Set(schools.map(school => school.state))).sort();

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative py-24 overflow-hidden animated-bg">
        {/* Dynamic background layers */}
        <div className="absolute inset-0">
          <img 
            src={heroImage} 
            alt="Schools" 
            className="w-full h-full object-cover transform scale-110 animate-pulse"
          />
          <div className="absolute inset-0 bg-gradient-hero opacity-90"></div>
          <div className="absolute inset-0 bg-gradient-mesh"></div>
        </div>
        
        {/* Floating elements */}
        <div className="absolute top-20 left-10 w-20 h-20 bg-white/10 rounded-full blur-xl animate-bounce-soft"></div>
        <div className="absolute bottom-20 right-10 w-32 h-32 bg-accent/20 rounded-full blur-2xl animate-pulse"></div>
        
        <div className="relative container mx-auto px-4 z-10">
          <div className="max-w-4xl mx-auto text-center text-white">
            {/* 3D floating icon */}
            <div className="inline-flex items-center justify-center w-20 h-20 glass rounded-2xl mb-8 transform-3d card-3d glow">
              <School className="h-10 w-10 text-primary-foreground" />
            </div>
            
            <h1 className="text-6xl md:text-7xl font-bold mb-8 animate-fade-in bg-gradient-to-r from-white via-white to-white/80 bg-clip-text text-transparent">
              Discover Schools
            </h1>
            
            <p className="text-2xl md:text-3xl text-white/95 mb-12 animate-slide-up font-light leading-relaxed">
              Find the perfect educational institution for your
              <span className="bg-gradient-to-r from-accent to-secondary bg-clip-text text-transparent font-semibold"> future</span>
            </p>
            
            {/* Advanced Search Bar */}
            <div className="max-w-3xl mx-auto animate-slide-up">
              <div className="relative glass-card p-2">
                <div className="relative">
                  <Search className="absolute left-6 top-1/2 transform -translate-y-1/2 h-6 w-6 text-primary z-10" />
                  <Input
                    placeholder="Search schools by name, city, or location..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-16 pr-6 py-6 text-xl bg-white/10 backdrop-blur-md border-0 shadow-none focus:bg-white/20 transition-all duration-500 text-white placeholder:text-white/70 rounded-xl"
                  />
                  {/* Animated border */}
                  <div className="absolute inset-0 bg-gradient-primary opacity-0 hover:opacity-20 transition-opacity duration-300 rounded-xl pointer-events-none"></div>
                </div>
              </div>
            </div>
            
            {/* Floating particles */}
            <div className="absolute top-1/2 left-1/4 w-2 h-2 bg-white/40 rounded-full animate-ping"></div>
            <div className="absolute top-1/3 right-1/4 w-3 h-3 bg-accent/60 rounded-full animate-bounce"></div>
          </div>
        </div>
      </section>

      {/* Modern Filters Section */}
      <section className="py-10 glass border-b border-glass-border relative">
        <div className="absolute inset-0 bg-gradient-mesh opacity-20"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-6 lg:space-y-0">
            <div className="flex flex-col sm:flex-row sm:items-center space-y-4 sm:space-y-0 sm:space-x-6">
              <div className="flex items-center space-x-3">
                <div className="p-2 rounded-xl bg-primary/10">
                  <Filter className="h-5 w-5 text-primary" />
                </div>
                <span className="font-semibold text-foreground text-lg">Filter by State:</span>
              </div>
              
              <div className="relative">
                <select
                  value={selectedState}
                  onChange={(e) => setSelectedState(e.target.value)}
                  className="glass-card px-6 py-3 rounded-xl border-0 text-foreground focus:ring-2 focus:ring-primary/30 transition-all duration-300 appearance-none cursor-pointer min-w-[180px] text-base font-medium"
                >
                  <option value="all">All States</option>
                  {uniqueStates.map((state) => (
                    <option key={state} value={state}>
                      {state}
                    </option>
                  ))}
                </select>
                {/* Custom dropdown arrow */}
                <div className="absolute right-4 top-1/2 transform -translate-y-1/2 pointer-events-none">
                  <div className="w-2 h-2 border-r-2 border-b-2 border-primary transform rotate-45"></div>
                </div>
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row sm:items-center space-y-4 sm:space-y-0 sm:space-x-6">
              <div className="glass-card px-4 py-2 rounded-xl">
                <span className="text-muted-foreground font-medium">
                  <span className="text-2xl font-bold text-primary">{filteredSchools.length}</span> school{filteredSchools.length !== 1 ? 's' : ''} found
                </span>
              </div>
              
              <div className="flex glass-card rounded-xl overflow-hidden p-1">
                <Button 
                  variant="ghost" 
                  size="sm" 
                  className="px-4 py-2 bg-gradient-primary text-primary-foreground hover:bg-gradient-secondary transition-all duration-300 rounded-lg"
                >
                  <Grid3X3 className="h-4 w-4 mr-2" />
                  Grid
                </Button>
                <Button 
                  variant="ghost" 
                  size="sm" 
                  className="px-4 py-2 hover:bg-white/10 transition-all duration-300 rounded-lg"
                >
                  <List className="h-4 w-4 mr-2" />
                  List
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Schools Grid */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          {loading ? (
            <div className="text-center py-16">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-4">
                <Loader2 className="h-8 w-8 text-primary animate-spin" />
              </div>
              <h3 className="text-2xl font-bold mb-2">Loading Schools</h3>
              <p className="text-muted-foreground">
                Fetching schools from database...
              </p>
            </div>
          ) : filteredSchools.length === 0 ? (
            <div className="text-center py-16">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-muted rounded-full mb-4">
                <Search className="h-8 w-8 text-muted-foreground" />
              </div>
              <h3 className="text-2xl font-bold mb-2">
                {schools.length === 0 ? "No schools in database" : "No schools found"}
              </h3>
              <p className="text-muted-foreground mb-6">
                {schools.length === 0 
                  ? "Add the first school to get started" 
                  : "Try adjusting your search criteria or filters"
                }
              </p>
              {schools.length === 0 ? (
                <Button 
                  onClick={() => window.location.href = "/add-school"}
                  className="bg-gradient-primary text-primary-foreground"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Add First School
                </Button>
              ) : (
                <Button 
                  onClick={() => {
                    setSearchTerm("");
                    setSelectedState("all");
                  }}
                  variant="outline"
                >
                  Clear Filters
                </Button>
              )}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredSchools.map((school, index) => (
                <div
                  key={school.id}
                  className="animate-fade-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <SchoolCard school={school} />
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Modern CTA Section */}
      <section className="py-20 bg-gradient-hero relative overflow-hidden animated-bg">
        {/* 3D floating elements */}
        <div className="absolute top-10 left-10 w-24 h-24 bg-white/5 rounded-2xl transform rotate-45 animate-bounce-soft"></div>
        <div className="absolute bottom-10 right-10 w-32 h-32 bg-accent/10 rounded-full blur-xl animate-pulse"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-primary opacity-10 rounded-full blur-3xl"></div>
        
        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="max-w-3xl mx-auto text-white">
            <div className="glass-card p-12 rounded-3xl transform-3d card-3d">
              <div className="space-y-6">
                <div className="inline-flex items-center justify-center w-16 h-16 glass rounded-2xl mb-4 glow">
                  <Plus className="h-8 w-8 text-primary-foreground" />
                </div>
                
                <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-white via-white to-white/90 bg-clip-text text-transparent">
                  Don't see your school listed?
                </h2>
                
                <p className="text-xl md:text-2xl text-white/95 mb-10 leading-relaxed">
                  Add your educational institution to our
                  <span className="bg-gradient-to-r from-accent to-secondary bg-clip-text text-transparent font-semibold"> comprehensive database</span>
                </p>
                
                <Button 
                  size="lg" 
                  className="btn-modern text-primary-foreground font-bold px-12 py-6 text-xl rounded-2xl transform hover:scale-110 transition-all duration-500 shadow-glow hover:shadow-large"
                  onClick={() => window.location.href = "/add-school"}
                >
                  <Plus className="h-6 w-6 mr-3" />
                  Add Your School
                </Button>
              </div>
              
              {/* Animated border */}
              <div className="absolute inset-0 bg-gradient-primary opacity-0 hover:opacity-10 transition-opacity duration-500 rounded-3xl pointer-events-none"></div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ShowSchools;