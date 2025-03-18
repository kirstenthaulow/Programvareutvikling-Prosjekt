import * as React from 'react';
import { useEffect, useState } from 'react';
import { Plus, Home } from 'lucide-react';
import supabase from '@/utils/supabase';
import Searchbar from './Searchbar';

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible';
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarRail,
} from '@/components/ui/sidebar';

type NavItem = {
  title: string;
  url: string;
  items?: NavItem[];
};

const staticNav: NavItem[] = [
  {
    title: 'Profile',
    url: '#',
    items: [
      {
        title: 'My profile',
        url: '/profile',
      },
      {
        title: 'Favorites',
        url: '/favorites',
      },
      {
        title: 'Groups',
        url: '/groups',
      },
      {
        title: 'Recommendations',
        url: '/index',
      },
    ],
  },
];

export function AppSidebar(props: React.ComponentProps<typeof Sidebar>) {
  const [courseItems, setCourseItems] = useState<NavItem[]>([]);
  const [searchQuery, setSearchQuery] = useState<string>('');

  useEffect(() => {
    async function fetchCoursesWithFiles() {
      const { data: folders, error: folderError } = await supabase.storage
        .from('Notater')
        .list('', {
          limit: 100,
          offset: 0,
          sortBy: { column: 'name', order: 'asc' },
        });
      if (folderError) {
        console.error('Error fetching courses:', folderError);
        return;
      }

      const coursesWithFiles = await Promise.all(
        (folders || []).map(async (folder) => {
          const { data: files } = await supabase.storage
            .from('Notater')
            .list(folder.name, {
              limit: 100,
              offset: 0,
              sortBy: { column: 'name', order: 'asc' },
            });

          const fileItems: NavItem[] = (files || []).map((file) => ({
            title: file.name,
            url: `/${folder.name}/${file.name}`,
          }));

          return {
            title: folder.name,
            url: `/${folder.name}`,
            items: fileItems,
          };
        })
      );

      setCourseItems(coursesWithFiles);
    }

    fetchCoursesWithFiles();
  }, []);

  const filteredCourses = courseItems
    .map((course) => {
      const filteredFiles =
        course.items?.filter((file) =>
          file.title.toLowerCase().includes(searchQuery.toLowerCase())
        ) || [];

      if (
        course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        filteredFiles.length > 0
      ) {
        return { ...course, items: filteredFiles };
      }

      return null;
    })
    .filter(Boolean) as NavItem[];

  const navMain: NavItem[] = [
    ...staticNav,
    {
      title: 'Courses',
      url: '#',
      items: filteredCourses,
    },
  ];

  return (
    <Sidebar {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" asChild>
              <a href="/coursesPage">
                <div className="bg-sidebar-primary text-sidebar-primary-foreground flex aspect-square size-8 items-center justify-center rounded-lg">
                  <Home className="size-4" />
                </div>
                <div className="flex flex-col gap-0.5 leading-none">
                  <span className="font-medium">MAIN PAGE</span>
                </div>
              </a>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
        <Searchbar
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarMenu>
            {navMain.map((item) => (
              <Collapsible key={item.title} defaultOpen>
                <SidebarMenuItem>
                  <CollapsibleTrigger asChild>
                    <SidebarMenuButton>{item.title} </SidebarMenuButton>
                  </CollapsibleTrigger>
                  {item.items && (
                    <CollapsibleContent>
                      <SidebarMenuSub>
                        {item.items.map((course) => (
                          <Collapsible key={course.title}>
                            <SidebarMenuSubItem>
                              <div className="flex justify-between items-center w-full">
                                <SidebarMenuSubButton asChild>
                                  <a href={course.url}>{course.title}</a>
                                </SidebarMenuSubButton>
                                {course.items && course.items.length > 0 && (
                                  <CollapsibleTrigger asChild>
                                    <SidebarMenuSubButton>
                                      <Plus className="size-4 ml-2" />
                                    </SidebarMenuSubButton>
                                  </CollapsibleTrigger>
                                )}
                              </div>
                              {course.items && (
                                <CollapsibleContent>
                                  <SidebarMenuSub>
                                    {course.items.map((file) => (
                                      <SidebarMenuSubItem key={file.title}>
                                        <SidebarMenuSubButton asChild>
                                          <a href={file.url}>{file.title}</a>
                                        </SidebarMenuSubButton>
                                      </SidebarMenuSubItem>
                                    ))}
                                  </SidebarMenuSub>
                                </CollapsibleContent>
                              )}
                            </SidebarMenuSubItem>
                          </Collapsible>
                        ))}
                      </SidebarMenuSub>
                    </CollapsibleContent>
                  )}
                </SidebarMenuItem>
              </Collapsible>
            ))}
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
      <SidebarRail />
    </Sidebar>
  );
}
