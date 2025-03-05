import * as React from 'react';
import { useEffect, useState } from 'react';
import { GalleryVerticalEnd, Minus, Plus } from 'lucide-react';
import supabase from '@/utils/supabase';

import { SearchForm } from '@/components/search-form';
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

// Eksempel på statisk navigasjon
const staticNav: NavItem[] = [
  {
    title: 'Profile',
    url: '#',
    items: [
      {
        title: 'Favorites',
        url: '/favorites',
      },
    ],
  },
];

export function AppSidebar(props: React.ComponentProps<typeof Sidebar>) {
  const [courseItems, setCourseItems] = useState<NavItem[]>([]);

  useEffect(() => {
    // Henter alle mapper (kurs) og tilhørende filer
    async function fetchCoursesWithFiles() {
      // 1. Hent alle kursmapper fra bucketen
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

      // 2. For hver mappe, hent filene
      const coursesWithFiles = await Promise.all(
        (folders || []).map(async (folder) => {
          const { data: files, error: fileError } = await supabase.storage
            .from('Notater')
            .list(folder.name, {
              limit: 100,
              offset: 0,
              sortBy: { column: 'name', order: 'asc' },
            });
          if (fileError) {
            console.error(
              `Error fetching files for ${folder.name}:`,
              fileError
            );
            return {
              title: folder.name,
              url: `/${folder.name}`,
              items: [],
            };
          }

          // 3. Bygg liste over filer som underkategori
          const fileItems: NavItem[] = (files || []).map((file) => ({
            title: file.name,
            url: `/${folder.name}/${file.name}`,
          }));

          return {
            title: folder.name,
            url: `/${folder.name}`, // lenke til selve kurs-siden om du ønsker
            items: fileItems, // filer som underkategori
          };
        })
      );

      setCourseItems(coursesWithFiles);
    }

    fetchCoursesWithFiles();
  }, []);

  // Legg sammen statisk navigasjon med "Courses"
  const navMain: NavItem[] = [
    ...staticNav,
    {
      title: 'Courses',
      url: '#',
      items: courseItems,
    },
  ];

  return (
    <Sidebar {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" asChild>
              <a href="#">
                <div className="bg-sidebar-primary text-sidebar-primary-foreground flex aspect-square size-8 items-center justify-center rounded-lg">
                  <GalleryVerticalEnd className="size-4" />
                </div>
                <div className="flex flex-col gap-0.5 leading-none">
                  <span className="font-medium">Documentation</span>
                  <span className="">v1.0.0</span>
                </div>
              </a>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
        <SearchForm />
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarMenu>
            {navMain.map((item) => {
              // Hvis vi har "Courses", rendres et Collapsible med alle kurs
              if (item.title === 'Courses' && item.items) {
                return (
                  <Collapsible key={item.title} defaultOpen>
                    <SidebarMenuItem>
                      <CollapsibleTrigger asChild>
                        <SidebarMenuButton>
                          {item.title}{' '}
                          <Plus className="ml-auto group-data-[state=open]/collapsible:hidden" />
                        </SidebarMenuButton>
                      </CollapsibleTrigger>
                      <CollapsibleContent>
                        <SidebarMenuSub>
                          {item.items.map((course) => (
                            <Collapsible key={course.title}>
                              <SidebarMenuSubItem>
                                <CollapsibleTrigger asChild>
                                  <SidebarMenuSubButton>
                                    {course.title}
                                  </SidebarMenuSubButton>
                                </CollapsibleTrigger>

                                {/* Hvis kurset har filer, rendres ny undermeny */}
                                {course.items && course.items.length > 0 && (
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
                    </SidebarMenuItem>
                  </Collapsible>
                );
              } else {
                // Statisk menyhåndtering
                return (
                  <Collapsible key={item.title}>
                    <SidebarMenuItem>
                      <CollapsibleTrigger asChild>
                        <SidebarMenuButton>
                          {item.title}{' '}
                          <Plus className="ml-auto group-data-[state=open]/collapsible:hidden" />
                        </SidebarMenuButton>
                      </CollapsibleTrigger>
                      {item.items?.length ? (
                        <CollapsibleContent>
                          <SidebarMenuSub>
                            {item.items.map((subItem) => (
                              <SidebarMenuSubItem key={subItem.title}>
                                <SidebarMenuSubButton asChild>
                                  <a href={subItem.url}>{subItem.title}</a>
                                </SidebarMenuSubButton>
                              </SidebarMenuSubItem>
                            ))}
                          </SidebarMenuSub>
                        </CollapsibleContent>
                      ) : null}
                    </SidebarMenuItem>
                  </Collapsible>
                );
              }
            })}
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
      <SidebarRail />
    </Sidebar>
  );
}
