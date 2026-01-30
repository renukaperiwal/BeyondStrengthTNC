import { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { Button } from '@/app/components/ui/button';
import { Card } from '@/app/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/app/components/ui/avatar';
import { Badge } from '@/app/components/ui/badge';
import { ChevronLeft, Users, Heart, MessageCircle, Bookmark, MoreHorizontal } from 'lucide-react';
import { mockPosts } from '@/data/mockData';
import { formatDistanceToNow } from 'date-fns';

export function CommunityDetailScreen() {
  const { selectedCommunity, setCurrentScreen, joinedCommunities, toggleCommunityJoin, likedPosts, togglePostLike, savedPosts, togglePostSave, setSelectedPost } = useApp();
  
  if (!selectedCommunity) return null;
  
  const isJoined = joinedCommunities.includes(selectedCommunity.id);
  const communityPosts = mockPosts.filter(p => p.communityId === selectedCommunity.id);
  
  const viewPost = (post: typeof mockPosts[0]) => {
    setSelectedPost(post);
    setCurrentScreen('post-detail');
  };
  
  return (
    <div className="min-h-screen bg-background pb-6">
      {/* Header Image */}
      <div className="relative h-48">
        <img 
          src={selectedCommunity.imageUrl} 
          alt={selectedCommunity.name}
          className="w-full h-full object-cover"
        />
        <Button
          variant="secondary"
          size="icon"
          onClick={() => setCurrentScreen('communities')}
          className="absolute top-4 left-4 w-10 h-10 rounded-full shadow-lg"
        >
          <ChevronLeft className="h-5 w-5" />
        </Button>
      </div>
      
      {/* Community Info */}
      <div className="px-6 -mt-8 relative z-10">
        <Card className="p-6 shadow-lg">
          <div className="flex items-start justify-between gap-4 mb-4">
            <div className="flex-1">
              <h1 className="text-2xl font-semibold mb-2">{selectedCommunity.name}</h1>
              <div className="flex items-center gap-2 mb-3">
                <Badge variant="secondary">{selectedCommunity.category}</Badge>
                <div className="flex items-center text-sm text-muted-foreground">
                  <Users className="w-4 h-4 mr-1" />
                  {selectedCommunity.memberCount.toLocaleString()} members
                </div>
              </div>
            </div>
          </div>
          
          <p className="text-muted-foreground mb-4 leading-relaxed">
            {selectedCommunity.description}
          </p>
          
          {selectedCommunity.tags && (
            <div className="flex flex-wrap gap-2 mb-4">
              {selectedCommunity.tags.map(tag => (
                <Badge key={tag} variant="outline" className="text-xs">
                  #{tag}
                </Badge>
              ))}
            </div>
          )}
          
          <Button
            onClick={() => toggleCommunityJoin(selectedCommunity.id)}
            className="w-full min-h-[48px]"
            variant={isJoined ? 'outline' : 'default'}
          >
            {isJoined ? 'Leave Community' : 'Join Community'}
          </Button>
        </Card>
      </div>
      
      {/* Moderation Notice */}
      <div className="px-6 mt-4">
        <Card className="p-3 bg-accent/30 border-accent">
          <p className="text-sm text-muted-foreground">
            🛡️ This community is moderated to ensure a safe, supportive environment
          </p>
        </Card>
      </div>
      
      {/* Posts */}
      <div className="px-6 mt-6">
        <h2 className="text-lg font-semibold mb-4">Recent Posts</h2>
        
        <div className="space-y-3">
          {communityPosts.length > 0 ? (
            communityPosts.map(post => (
              <Card key={post.id} className="p-4">
                <div className="flex items-start gap-3 mb-3">
                  <Avatar className="w-10 h-10">
                    <AvatarImage src={post.author.avatar} />
                    <AvatarFallback>{post.author.name[0]}</AvatarFallback>
                  </Avatar>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="font-semibold">{post.author.name}</p>
                      {post.author.role === 'ally' && (
                        <Badge variant="secondary" className="text-xs">Ally</Badge>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {formatDistanceToNow(post.timestamp, { addSuffix: true })}
                    </p>
                  </div>
                  
                  <Button variant="ghost" size="icon" className="flex-shrink-0">
                    <MoreHorizontal className="h-5 w-5" />
                  </Button>
                </div>
                
                <div 
                  onClick={() => viewPost(post)}
                  className="cursor-pointer"
                >
                  <p className="text-foreground mb-3 leading-relaxed">
                    {post.content}
                  </p>
                  
                  {post.imageUrl && (
                    <div className="rounded-lg overflow-hidden mb-3">
                      <img 
                        src={post.imageUrl} 
                        alt=""
                        className="w-full h-auto"
                      />
                    </div>
                  )}
                </div>
                
                <div className="flex items-center gap-4 pt-3 border-t border-border">
                  <Button 
                    variant="ghost" 
                    size="sm"
                    onClick={() => togglePostLike(post.id)}
                    className={likedPosts.includes(post.id) ? 'text-primary' : ''}
                  >
                    <Heart className={`h-5 w-5 mr-2 ${likedPosts.includes(post.id) ? 'fill-current' : ''}`} />
                    {post.likes + (likedPosts.includes(post.id) ? 1 : 0)}
                  </Button>
                  
                  <Button 
                    variant="ghost" 
                    size="sm"
                    onClick={() => viewPost(post)}
                  >
                    <MessageCircle className="h-5 w-5 mr-2" />
                    {post.comments}
                  </Button>
                  
                  <Button 
                    variant="ghost" 
                    size="sm"
                    onClick={() => togglePostSave(post.id)}
                    className={`ml-auto ${savedPosts.includes(post.id) ? 'text-primary' : ''}`}
                  >
                    <Bookmark className={`h-5 w-5 ${savedPosts.includes(post.id) ? 'fill-current' : ''}`} />
                  </Button>
                </div>
              </Card>
            ))
          ) : (
            <div className="text-center py-12">
              <MessageCircle className="w-16 h-16 mx-auto text-muted-foreground/30 mb-4" />
              <p className="text-muted-foreground">No posts yet in this community</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
