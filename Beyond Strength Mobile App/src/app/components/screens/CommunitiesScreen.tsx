import { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { Card } from '@/app/components/ui/card';
import { Button } from '@/app/components/ui/button';
import { Input } from '@/app/components/ui/input';
import { Badge } from '@/app/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/app/components/ui/tabs';
import { Search, Users, ChevronRight } from 'lucide-react';
import { mockCommunities } from '@/data/mockData';

export function CommunitiesScreen() {
  const { joinedCommunities, setSelectedCommunity, setCurrentScreen } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  
  const joined = mockCommunities.filter(c => joinedCommunities.includes(c.id));
  const discover = mockCommunities.filter(c => !joinedCommunities.includes(c.id));
  
  const filterCommunities = (communities: typeof mockCommunities) => {
    if (!searchQuery) return communities;
    return communities.filter(c => 
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.category.toLowerCase().includes(searchQuery.toLowerCase())
    );
  };
  
  const viewCommunity = (community: typeof mockCommunities[0]) => {
    setSelectedCommunity(community);
    setCurrentScreen('community-detail');
  };
  
  return (
    <div className="pb-20">
      {/* Header */}
      <div className="bg-card border-b border-border p-6 pb-4">
        <h1 className="text-2xl font-semibold mb-4">Communities</h1>
        
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input
            placeholder="Search communities..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 min-h-[48px]"
          />
        </div>
      </div>
      
      {/* Content */}
      <Tabs defaultValue="discover" className="flex flex-col h-full">
        <TabsList className="w-full rounded-none border-b bg-card h-auto p-0">
          <TabsTrigger 
            value="discover" 
            className="flex-1 min-h-[48px] rounded-none data-[state=active]:bg-primary data-[state=active]:text-primary-foreground font-semibold"
          >
            Discover
          </TabsTrigger>
          <TabsTrigger 
            value="joined" 
            className="flex-1 min-h-[48px] rounded-none data-[state=active]:bg-primary data-[state=active]:text-primary-foreground font-semibold"
          >
            My Communities ({joined.length})
          </TabsTrigger>
        </TabsList>
        
        <TabsContent value="discover" className="mt-0">
          <div className="p-6 space-y-3">
            {filterCommunities(discover).map(community => (
              <Card 
                key={community.id}
                onClick={() => viewCommunity(community)}
                className="overflow-hidden cursor-pointer hover:shadow-md transition-shadow"
              >
                <div className="flex gap-4">
                  <div className="w-24 h-24 flex-shrink-0 overflow-hidden">
                    <img 
                      src={community.imageUrl} 
                      alt={community.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  
                  <div className="flex-1 py-3 pr-4 min-w-0">
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold mb-1">{community.name}</h3>
                        <Badge variant="secondary" className="text-xs mb-2">
                          {community.category}
                        </Badge>
                      </div>
                      <ChevronRight className="w-5 h-5 text-muted-foreground flex-shrink-0" />
                    </div>
                    <p className="text-sm text-muted-foreground mb-2 line-clamp-2">
                      {community.description}
                    </p>
                    <div className="flex items-center text-sm text-muted-foreground">
                      <Users className="w-4 h-4 mr-1" />
                      {community.memberCount.toLocaleString()} members
                    </div>
                  </div>
                </div>
              </Card>
            ))}
            
            {filterCommunities(discover).length === 0 && (
              <div className="text-center py-12">
                <p className="text-muted-foreground">No communities found</p>
              </div>
            )}
          </div>
        </TabsContent>
        
        <TabsContent value="joined" className="mt-0">
          <div className="p-6 space-y-3">
            {joined.length === 0 ? (
              <div className="text-center py-12">
                <Users className="w-16 h-16 mx-auto text-muted-foreground/30 mb-4" />
                <p className="text-lg font-medium mb-2">No communities yet</p>
                <p className="text-muted-foreground mb-4">
                  Join communities to connect with others
                </p>
                <Button onClick={() => {}}>
                  Explore Communities
                </Button>
              </div>
            ) : (
              filterCommunities(joined).map(community => (
                <Card 
                  key={community.id}
                  onClick={() => viewCommunity(community)}
                  className="overflow-hidden cursor-pointer hover:shadow-md transition-shadow"
                >
                  <div className="flex gap-4">
                    <div className="w-24 h-24 flex-shrink-0 overflow-hidden">
                      <img 
                        src={community.imageUrl} 
                        alt={community.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    
                    <div className="flex-1 py-3 pr-4 min-w-0">
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <div className="flex-1 min-w-0">
                          <h3 className="font-semibold mb-1">{community.name}</h3>
                          <Badge variant="secondary" className="text-xs mb-2">
                            {community.category}
                          </Badge>
                        </div>
                        <ChevronRight className="w-5 h-5 text-muted-foreground flex-shrink-0" />
                      </div>
                      <p className="text-sm text-muted-foreground mb-2 line-clamp-2">
                        {community.description}
                      </p>
                      <div className="flex items-center text-sm text-muted-foreground">
                        <Users className="w-4 h-4 mr-1" />
                        {community.memberCount.toLocaleString()} members
                      </div>
                    </div>
                  </div>
                </Card>
              ))
            )}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}