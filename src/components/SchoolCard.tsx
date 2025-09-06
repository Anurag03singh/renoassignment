import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, Phone, Mail } from "lucide-react";
import type { School } from "@/services/api";

interface SchoolCardProps {
  school: School;
}

const SchoolCard = ({ school }: SchoolCardProps) => {
  return (
    <Card className="group overflow-hidden glass-card border-0 shadow-soft hover:shadow-large transition-all duration-500 transform-3d card-3d hover:scale-[1.02] cursor-pointer relative">
      {/* Animated background gradient */}
      <div className="absolute inset-0 bg-gradient-mesh opacity-20 animate-pulse"></div>
      
      <div className="relative z-10">
        <div className="aspect-[4/3] overflow-hidden relative">
          {/* Overlay gradient for better text contrast */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent z-10"></div>
          
          <img
            src={school.image}
            alt={school.name}
            className="w-full h-full object-cover transition-all duration-500 group-hover:scale-110 group-hover:brightness-110"
            onError={(e) => {
              e.currentTarget.src = "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=800&h=600&fit=crop&crop=center";
            }}
          />
          
          {/* 3D floating badge */}
          <div className="absolute top-4 right-4 z-20">
            <Badge className="glass bg-primary/20 text-primary-foreground backdrop-blur-md border border-white/20 shadow-lg transform transition-all duration-300 group-hover:scale-110 group-hover:rotate-3">
              {school.state}
            </Badge>
          </div>
          
          {/* Glowing border effect */}
          <div className="absolute inset-0 border-2 border-transparent bg-gradient-primary opacity-0 group-hover:opacity-20 transition-opacity duration-300 rounded-t-lg"></div>
        </div>
      </div>
      
      <CardContent className="relative p-6 z-10">
        {/* Floating content with glass effect */}
        <div className="space-y-4 relative">
          <div className="relative">
            <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-all duration-300 line-clamp-1 transform group-hover:translate-x-2">
              {school.name}
            </h3>
            
            {/* Animated underline */}
            <div className="h-0.5 bg-gradient-primary scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300 mt-1"></div>
            
            <div className="flex items-start space-x-3 mt-3 text-muted-foreground">
              <div className="p-2 rounded-full bg-primary/10 group-hover:bg-primary/20 transition-colors duration-300">
                <MapPin className="h-4 w-4 text-primary group-hover:scale-110 transition-transform duration-300" />
              </div>
              <div className="text-sm leading-relaxed flex-1">
                <p className="line-clamp-2 group-hover:text-foreground transition-colors duration-300">{school.address}</p>
                <p className="font-semibold text-foreground mt-1 transform group-hover:translate-x-1 transition-transform duration-300">{school.city}</p>
              </div>
            </div>
          </div>
          
          <div className="grid grid-cols-1 gap-3">
            <div className="flex items-center space-x-3 text-sm text-muted-foreground p-2 rounded-lg glass hover:bg-white/10 transition-all duration-300 group-hover:transform group-hover:translate-x-1">
              <div className="p-1.5 rounded-full bg-secondary/10">
                <Phone className="h-3.5 w-3.5 text-secondary" />
              </div>
              <span className="group-hover:text-foreground transition-colors duration-300">{school.contact}</span>
            </div>
            <div className="flex items-center space-x-3 text-sm text-muted-foreground p-2 rounded-lg glass hover:bg-white/10 transition-all duration-300 group-hover:transform group-hover:translate-x-1">
              <div className="p-1.5 rounded-full bg-accent/10">
                <Mail className="h-3.5 w-3.5 text-accent" />
              </div>
              <span className="truncate group-hover:text-foreground transition-colors duration-300">{school.email_id}</span>
            </div>
          </div>
          
          {/* Hover overlay effect */}
          <div className="absolute inset-0 bg-gradient-primary opacity-0 group-hover:opacity-5 transition-opacity duration-500 rounded-lg pointer-events-none"></div>
        </div>
      </CardContent>
    </Card>
  );
};

export default SchoolCard;