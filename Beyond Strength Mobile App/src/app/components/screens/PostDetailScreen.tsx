import { useApp } from '@/context/AppContext';
import { Button } from '@/app/components/ui/button';
import { Card } from '@/app/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/app/components/ui/avatar';
import { Badge } from '@/app/components/ui/badge';
import { Textarea } from '@/app/components/ui/textarea';
import { ChevronLeft, Heart, MessageCircle, Bookmark, MoreHorizontal } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { useState } from 'react';

export function PostDetailScreen() {
  const { selectedPost, setCurrentScreen, likedPosts, togglePostLike, savedPosts, togglePostSave } = useApp();
  const [comment, setComment] = useState('');
  
  if (!selectedPost) return null;
  
  // Mock comments
  const mockComments = [
    {
      id: '1',
      author: { name: 'Jordan Lee', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Jordan' },
      content: 'This is so inspiring! Thank you for sharing.',
      timestamp: new Date(Date.now() - 3600000),
      likes: 5,
    },
    {
      id: '2',
      author: { name: 'Taylor Kim', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Taylor' },
      content: 'I\'ve been looking for something like this. Where can I find more info?',
      timestamp: new Date(Date.now() - 7200000),
      likes: 2,
    },
  ];
  
  return (
    <div className="min-h-screen bg-background pb-6">
      {/* Header */}
      <div className="bg-card border-b border-border p-4">
        <div className="flex items-center gap-3">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setCurrentScreen('community-detail')}
          >
            <ChevronLeft className="h-5 w-5" />
          </Button>
          <h1 className="text-lg font-semibold">Post</h1>
        </div>
      </div>
      
      {/* Content */}
      <div className="px-6 py-6 space-y-6">
        {/* Original Post */}
        <Card className="p-6">
          <div className="flex items-start gap-3 mb-4">
            <Avatar className="w-12 h-12">
              <AvatarImage src={selectedPost.author.avatar} />
              <AvatarFallback>{selectedPost.author.name[0]}</AvatarFallback>
            </Avatar>
            
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <p className="font-semibold">{selectedPost.author.name}</p>
                {selectedPost.author.role === 'ally' && (
                  <Badge variant="secondary" className="text-xs">Ally</Badge>
                )}
              </div>
              <p className="text-sm text-muted-foreground">
                {formatDistanceToNow(selectedPost.timestamp, { addSuffix: true })} • {selectedPost.communityName}
              </p>
            </div>
            
            <Button variant="ghost" size="icon">
              <MoreHorizontal className="h-5 w-5" />
            </Button>
          </div>
          
          <p className="text-foreground mb-4 leading-relaxed whitespace-pre-wrap">
            {selectedPost.content}
          </p>
          
          {selectedPost.imageUrl && (
            <div className="rounded-lg overflow-hidden mb-4">
              <img 
                src={selectedPost.imageUrl} 
                alt=""
                className="w-full h-auto"
              />
            </div>
          )}
          
          <div className="flex items-center gap-4 pt-4 border-t border-border">
            <Button 
              variant="ghost" 
              size="sm"
              onClick={() => togglePostLike(selectedPost.id)}
              className={likedPosts.includes(selectedPost.id) ? 'text-primary' : ''}
            >
              <Heart className={`h-5 w-5 mr-2 ${likedPosts.includes(selectedPost.id) ? 'fill-current' : ''}`} />
              {selectedPost.likes + (likedPosts.includes(selectedPost.id) ? 1 : 0)}
            </Button>
            
            <Button variant="ghost" size="sm">
              <MessageCircle className="h-5 w-5 mr-2" />
              {selectedPost.comments + mockComments.length}
            </Button>
            
            <Button 
              variant="ghost" 
              size="sm"
              onClick={() => togglePostSave(selectedPost.id)}
              className={`ml-auto ${savedPosts.includes(selectedPost.id) ? 'text-primary' : ''}`}
            >
              <Bookmark className={`h-5 w-5 ${savedPosts.includes(selectedPost.id) ? 'fill-current' : ''}`} />
            </Button>
          </div>
        </Card>
        
        {/* Comments */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Comments</h3>
          
          <div className="space-y-4 mb-6">
            {mockComments.map(comment => (
              <Card key={comment.id} className="p-4">
                <div className="flex items-start gap-3 mb-3">
                  <Avatar className="w-9 h-9">
                    <AvatarImage src={comment.author.avatar} />
                    <AvatarFallback>{comment.author.name[0]}</AvatarFallback>
                  </Avatar>
                  
                  <div className="flex-1">
                    <p className="font-semibold text-sm">{comment.author.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {formatDistanceToNow(comment.timestamp, { addSuffix: true })}
                    </p>
                  </div>
                </div>
                
                <p className="text-sm leading-relaxed mb-2">{comment.content}</p>
                
                <Button variant="ghost" size="sm" className="text-xs -ml-2">
                  <Heart className="h-3 w-3 mr-1" />
                  {comment.likes}
                </Button>
              </Card>
            ))}
          </div>
          
          {/* Add comment */}
          <Card className="p-4">
            <Textarea
              placeholder="Add a supportive comment..."
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              rows={3}
              className="mb-3 resize-none"
            />
            <Button 
              className="w-full min-h-[44px]"
              disabled={!comment.trim()}
              onClick={() => {
                // In real app, post comment
                setComment('');
                alert('Comment posted!');
              }}
            >
              Post Comment
            </Button>
          </Card>
        </div>
      </div>
    </div>
  );
}
