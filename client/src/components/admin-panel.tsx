import { useState } from "react";
import { Plus, Upload, Trash2 } from "lucide-react";
import { useMutation, useQuery } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { insertMessageSchema } from "@shared/schema";
import type { Photo, Message } from "@shared/schema";

const photoFormSchema = z.object({
  photo: z.instanceof(FileList).refine((files) => files.length > 0, "Photo is required"),
  caption: z.string().optional(),
});

type PhotoFormValues = z.infer<typeof photoFormSchema>;

const messageFormSchema = insertMessageSchema.extend({
  text: z.string().min(1, "Message is required"),
  author: z.string().min(1, "Author name is required"),
});

type MessageFormValues = z.infer<typeof messageFormSchema>;

export function AdminPanel() {
  const [photoDialogOpen, setPhotoDialogOpen] = useState(false);
  const [messageDialogOpen, setMessageDialogOpen] = useState(false);
  const { toast } = useToast();

  const { data: photos = [], isLoading: photosLoading } = useQuery<Photo[]>({
    queryKey: ["/api/photos"],
  });

  const { data: messages = [], isLoading: messagesLoading } = useQuery<Message[]>({
    queryKey: ["/api/messages"],
  });

  const photoForm = useForm<PhotoFormValues>({
    resolver: zodResolver(photoFormSchema),
    defaultValues: {
      caption: "",
    },
  });

  const messageForm = useForm<MessageFormValues>({
    resolver: zodResolver(messageFormSchema),
    defaultValues: {
      text: "",
      author: "",
      order: 0,
    },
  });

  const uploadPhotoMutation = useMutation({
    mutationFn: async (data: { file: File; caption: string }) => {
      const formData = new FormData();
      formData.append("photo", data.file);
      formData.append("caption", data.caption);
      formData.append("order", String(photos.length));

      const response = await fetch("/api/photos", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        throw new Error("Failed to upload photo");
      }

      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/photos"] });
      toast({
        title: "Success",
        description: "Photo uploaded successfully",
      });
      photoForm.reset();
      setPhotoDialogOpen(false);
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to upload photo",
        variant: "destructive",
      });
    },
  });

  const deletePhotoMutation = useMutation({
    mutationFn: async (id: string) => {
      await apiRequest("DELETE", `/api/photos/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/photos"] });
      toast({
        title: "Success",
        description: "Photo deleted successfully",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to delete photo",
        variant: "destructive",
      });
    },
  });

  const createMessageMutation = useMutation({
    mutationFn: async (data: { text: string; author: string; order: number }) => {
      return apiRequest("POST", "/api/messages", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/messages"] });
      toast({
        title: "Success",
        description: "Message added successfully",
      });
      messageForm.reset();
      setMessageDialogOpen(false);
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to add message",
        variant: "destructive",
      });
    },
  });

  const deleteMessageMutation = useMutation({
    mutationFn: async (id: string) => {
      await apiRequest("DELETE", `/api/messages/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/messages"] });
      toast({
        title: "Success",
        description: "Message deleted successfully",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to delete message",
        variant: "destructive",
      });
    },
  });

  const onPhotoSubmit = (data: PhotoFormValues) => {
    if (data.photo && data.photo.length > 0) {
      uploadPhotoMutation.mutate({
        file: data.photo[0],
        caption: data.caption || "",
      });
    }
  };

  const onMessageSubmit = (data: MessageFormValues) => {
    createMessageMutation.mutate({
      text: data.text,
      author: data.author,
      order: messages.length,
    });
  };

  return (
    <div className="min-h-screen bg-background text-foreground p-4 md:p-8">
      <div className="container mx-auto max-w-6xl space-y-8">
        <div>
          <h1 className="text-3xl md:text-4xl font-serif font-semibold text-primary mb-2" data-testid="text-admin-title">
            Admin Panel
          </h1>
          <p className="text-muted-foreground" data-testid="text-admin-description">
            Add photos and messages for Dad's birthday celebration
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          <Card data-testid="card-photos-section">
            <CardHeader className="flex flex-row items-center justify-between gap-2 flex-wrap space-y-0 pb-2">
              <CardTitle className="flex items-center gap-2" data-testid="text-photos-title">
                <Upload className="w-5 h-5" />
                Photos ({photos.length})
              </CardTitle>
              <Dialog open={photoDialogOpen} onOpenChange={setPhotoDialogOpen}>
                <DialogTrigger asChild>
                  <Button size="sm" data-testid="button-add-photo">
                    <Plus className="w-4 h-4 mr-2" />
                    Add Photo
                  </Button>
                </DialogTrigger>
                <DialogContent data-testid="dialog-add-photo">
                  <DialogHeader>
                    <DialogTitle>Upload Photo</DialogTitle>
                  </DialogHeader>
                  <Form {...photoForm}>
                    <form onSubmit={photoForm.handleSubmit(onPhotoSubmit)} className="space-y-4">
                      <FormField
                        control={photoForm.control}
                        name="photo"
                        render={({ field: { onChange, value, ...field } }) => (
                          <FormItem>
                            <FormLabel>Photo</FormLabel>
                            <FormControl>
                              <Input
                                type="file"
                                accept="image/*"
                                onChange={(e) => onChange(e.target.files)}
                                data-testid="input-photo-file"
                                {...field}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={photoForm.control}
                        name="caption"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Caption (Optional)</FormLabel>
                            <FormControl>
                              <Input
                                placeholder="A special moment..."
                                data-testid="input-photo-caption"
                                {...field}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <div className="flex gap-2 justify-end">
                        <Button
                          type="button"
                          variant="ghost"
                          onClick={() => setPhotoDialogOpen(false)}
                          data-testid="button-cancel-photo"
                        >
                          Cancel
                        </Button>
                        <Button
                          type="submit"
                          disabled={uploadPhotoMutation.isPending}
                          data-testid="button-submit-photo"
                        >
                          {uploadPhotoMutation.isPending ? "Uploading..." : "Upload"}
                        </Button>
                      </div>
                    </form>
                  </Form>
                </DialogContent>
              </Dialog>
            </CardHeader>
            <CardContent>
              {photosLoading ? (
                <div className="text-center py-8 text-muted-foreground" data-testid="text-photos-loading">
                  Loading photos...
                </div>
              ) : photos.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground" data-testid="text-photos-empty">
                  No photos uploaded yet. Add your first photo to get started!
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-3">
                  {photos.map((photo) => (
                    <div
                      key={photo.id}
                      className="relative group aspect-video rounded-md overflow-hidden"
                      data-testid={`photo-item-${photo.id}`}
                    >
                      <img
                        src={photo.url}
                        alt={photo.caption || "Birthday photo"}
                        className="w-full h-full object-cover"
                        data-testid={`img-photo-${photo.id}`}
                      />
                      <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 transition-all flex items-center justify-center">
                        <Button
                          size="icon"
                          variant="destructive"
                          className="opacity-0 group-hover:opacity-100 transition-opacity"
                          onClick={() => deletePhotoMutation.mutate(photo.id)}
                          disabled={deletePhotoMutation.isPending}
                          data-testid={`button-delete-photo-${photo.id}`}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                      {photo.caption && (
                        <div className="absolute bottom-0 left-0 right-0 bg-black bg-opacity-70 text-white text-xs p-2 truncate" data-testid={`text-photo-caption-${photo.id}`}>
                          {photo.caption}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          <Card data-testid="card-messages-section">
            <CardHeader className="flex flex-row items-center justify-between gap-2 flex-wrap space-y-0 pb-2">
              <CardTitle className="flex items-center gap-2" data-testid="text-messages-title">
                <Plus className="w-5 h-5" />
                Messages ({messages.length})
              </CardTitle>
              <Dialog open={messageDialogOpen} onOpenChange={setMessageDialogOpen}>
                <DialogTrigger asChild>
                  <Button size="sm" data-testid="button-add-message">
                    <Plus className="w-4 h-4 mr-2" />
                    Add Message
                  </Button>
                </DialogTrigger>
                <DialogContent data-testid="dialog-add-message">
                  <DialogHeader>
                    <DialogTitle>Add Birthday Message</DialogTitle>
                  </DialogHeader>
                  <Form {...messageForm}>
                    <form onSubmit={messageForm.handleSubmit(onMessageSubmit)} className="space-y-4">
                      <FormField
                        control={messageForm.control}
                        name="text"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Message</FormLabel>
                            <FormControl>
                              <Textarea
                                placeholder="Write your birthday wishes..."
                                rows={4}
                                data-testid="input-message-text"
                                {...field}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={messageForm.control}
                        name="author"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>From</FormLabel>
                            <FormControl>
                              <Input
                                placeholder="Your name"
                                data-testid="input-message-author"
                                {...field}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <div className="flex gap-2 justify-end">
                        <Button
                          type="button"
                          variant="ghost"
                          onClick={() => setMessageDialogOpen(false)}
                          data-testid="button-cancel-message"
                        >
                          Cancel
                        </Button>
                        <Button
                          type="submit"
                          disabled={createMessageMutation.isPending}
                          data-testid="button-submit-message"
                        >
                          {createMessageMutation.isPending ? "Adding..." : "Add Message"}
                        </Button>
                      </div>
                    </form>
                  </Form>
                </DialogContent>
              </Dialog>
            </CardHeader>
            <CardContent>
              {messagesLoading ? (
                <div className="text-center py-8 text-muted-foreground" data-testid="text-messages-loading">
                  Loading messages...
                </div>
              ) : messages.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground" data-testid="text-messages-empty">
                  No messages yet. Add your first birthday wish!
                </div>
              ) : (
                <div className="space-y-3">
                  {messages.map((message) => (
                    <Card
                      key={message.id}
                      className="relative group p-4"
                      data-testid={`message-item-${message.id}`}
                    >
                      <div className="pr-8">
                        <p className="text-sm italic mb-2" data-testid={`text-message-text-${message.id}`}>
                          "{message.text}"
                        </p>
                        <p className="text-xs text-muted-foreground text-right" data-testid={`text-message-author-${message.id}`}>
                          — {message.author}
                        </p>
                      </div>
                      <Button
                        size="icon"
                        variant="ghost"
                        className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity"
                        onClick={() => deleteMessageMutation.mutate(message.id)}
                        disabled={deleteMessageMutation.isPending}
                        data-testid={`button-delete-message-${message.id}`}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </Card>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        <Card data-testid="card-preview-info">
          <CardHeader>
            <CardTitle>Preview Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <p className="text-muted-foreground" data-testid="text-preview-info">
              The birthday slideshow will automatically unlock at midnight on{" "}
              <span className="font-semibold text-foreground">October 19, 2025</span> (Las Vegas time).
            </p>
            <p className="text-sm text-muted-foreground" data-testid="text-preview-link">
              Visit the <a href="/" className="text-primary underline hover:no-underline" data-testid="link-home">home page</a> to see the countdown timer.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
