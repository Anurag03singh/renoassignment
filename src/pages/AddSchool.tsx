import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import Navigation from "@/components/Navigation";
import { School, Upload, MapPin, Mail, Phone, Building2 } from "lucide-react";
import { apiService } from "@/services/api";
import { useState } from "react";

const schoolSchema = z.object({
  name: z.string().min(2, "School name must be at least 2 characters"),
  address: z.string().min(5, "Address must be at least 5 characters"),
  city: z.string().min(2, "City must be at least 2 characters"),
  state: z.string().min(2, "State must be at least 2 characters"),
  contact: z.string().regex(/^\d{10}$/, "Contact must be a 10-digit number"),
  email_id: z.string().email("Please enter a valid email address"),
  image: z.any().optional(),
});

type SchoolFormData = z.infer<typeof schoolSchema>;

const AddSchool = () => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const form = useForm<SchoolFormData>({
    resolver: zodResolver(schoolSchema),
    defaultValues: {
      name: "",
      address: "",
      city: "",
      state: "",
      contact: "",
      email_id: "",
    },
  });

  const onSubmit = async (data: SchoolFormData) => {
    setIsSubmitting(true);
    
    try {
      const schoolData = {
        name: data.name,
        address: data.address,
        city: data.city,
        state: data.state,
        contact: data.contact,
        email_id: data.email_id,
      };

      const imageFile = data.image instanceof FileList ? data.image[0] : data.image;
      
      const response = await apiService.createSchool(schoolData, imageFile);
      
      if (response.success) {
        toast({
          title: "School Added Successfully!",
          description: `${data.name} has been added to the database.`,
          className: "bg-success text-success-foreground",
        });
        form.reset();
      } else {
        throw new Error(response.message || 'Failed to add school');
      }
    } catch (error) {
      console.error('Error adding school:', error);
      toast({
        title: "Error Adding School",
        description: error instanceof Error ? error.message : "An unexpected error occurred. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8 animate-fade-in">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-primary rounded-full mb-4 shadow-medium">
              <School className="h-8 w-8 text-primary-foreground" />
            </div>
            <h1 className="text-4xl font-bold mb-2">Add New School</h1>
            <p className="text-muted-foreground text-lg">
              Enter the school details to add it to our database
            </p>
          </div>

          {/* Form Card */}
          <Card className="shadow-large bg-gradient-card border-0">
            <CardHeader className="text-center pb-6">
              <CardTitle className="text-2xl bg-gradient-primary bg-clip-text text-transparent">
                School Information
              </CardTitle>
              <CardDescription className="text-base">
                Please fill in all the required information about the school
              </CardDescription>
            </CardHeader>
            
            <CardContent>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* School Name */}
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem className="md:col-span-2">
                          <FormLabel className="flex items-center space-x-2 text-base font-semibold">
                            <Building2 className="h-4 w-4 text-primary" />
                            <span>School Name</span>
                          </FormLabel>
                          <FormControl>
                            <Input 
                              placeholder="Enter school name" 
                              className="h-12 text-base transition-all duration-300 focus:shadow-soft focus:ring-2 focus:ring-primary/20" 
                              {...field} 
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    {/* Address */}
                    <FormField
                      control={form.control}
                      name="address"
                      render={({ field }) => (
                        <FormItem className="md:col-span-2">
                          <FormLabel className="flex items-center space-x-2 text-base font-semibold">
                            <MapPin className="h-4 w-4 text-primary" />
                            <span>Address</span>
                          </FormLabel>
                          <FormControl>
                            <Textarea 
                              placeholder="Enter complete address" 
                              className="min-h-[100px] text-base transition-all duration-300 focus:shadow-soft focus:ring-2 focus:ring-primary/20" 
                              {...field} 
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    {/* City */}
                    <FormField
                      control={form.control}
                      name="city"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-base font-semibold">City</FormLabel>
                          <FormControl>
                            <Input 
                              placeholder="Enter city" 
                              className="h-12 text-base transition-all duration-300 focus:shadow-soft focus:ring-2 focus:ring-primary/20" 
                              {...field} 
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    {/* State */}
                    <FormField
                      control={form.control}
                      name="state"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-base font-semibold">State</FormLabel>
                          <FormControl>
                            <Input 
                              placeholder="Enter state" 
                              className="h-12 text-base transition-all duration-300 focus:shadow-soft focus:ring-2 focus:ring-primary/20" 
                              {...field} 
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    {/* Contact */}
                    <FormField
                      control={form.control}
                      name="contact"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="flex items-center space-x-2 text-base font-semibold">
                            <Phone className="h-4 w-4 text-primary" />
                            <span>Contact Number</span>
                          </FormLabel>
                          <FormControl>
                            <Input 
                              placeholder="10-digit phone number" 
                              className="h-12 text-base transition-all duration-300 focus:shadow-soft focus:ring-2 focus:ring-primary/20" 
                              {...field} 
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    {/* Email */}
                    <FormField
                      control={form.control}
                      name="email_id"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="flex items-center space-x-2 text-base font-semibold">
                            <Mail className="h-4 w-4 text-primary" />
                            <span>Email Address</span>
                          </FormLabel>
                          <FormControl>
                            <Input 
                              type="email" 
                              placeholder="school@example.com" 
                              className="h-12 text-base transition-all duration-300 focus:shadow-soft focus:ring-2 focus:ring-primary/20" 
                              {...field} 
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    {/* Image Upload */}
                    <FormField
                      control={form.control}
                      name="image"
                      render={({ field: { onChange, value, ...field } }) => (
                        <FormItem className="md:col-span-2">
                          <FormLabel className="flex items-center space-x-2 text-base font-semibold">
                            <Upload className="h-4 w-4 text-primary" />
                            <span>School Image</span>
                          </FormLabel>
                          <FormControl>
                            <Input
                              type="file"
                              accept="image/*"
                              className="h-12 text-base file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-primary file:text-primary-foreground hover:file:bg-primary/90 transition-all duration-300"
                              onChange={(e) => onChange(e.target.files?.[0])}
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  {/* Submit Button */}
                  <div className="pt-6">
                    <Button 
                      type="submit" 
                      className="w-full h-14 text-lg font-semibold bg-gradient-primary hover:shadow-large transform hover:scale-[1.02] transition-all duration-300"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? "Adding School..." : "Add School"}
                    </Button>
                  </div>
                </form>
              </Form>
            </CardContent>
          </Card>

          {/* Info Card */}
          <Card className="mt-8 bg-secondary/10 border-secondary/20">
            <CardContent className="p-6 text-center">
              <p className="text-sm text-muted-foreground">
                <strong>Connected to MySQL Database:</strong> This form now saves data to a real MySQL database 
                and stores images in the schoolImages folder on the server.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default AddSchool;