import {
  Activity,
  ArrowLeftRight,
  BookOpen,
  Calendar,
  ChartColumn,
  FileChartColumn,
  TrendingDown,
  TrendingUp,
  User,
  UserGroup,
  BuildingComplex,
  Settings,
  ShieldCheck,
  Network,
  Target,
  FolderKanban,
  CalendarRange,
  Wallet,
  LayoutDashboard,
} from 'lucide-react';
import { NavLink, useLocation } from 'react-router';
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from '../ui/sidebar';

function isPathActive(pathname: string, url: string) {
  return pathname === url || pathname.startsWith(`${url}/`);
}

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const { pathname } = useLocation();

  return (
    <Sidebar {...props} className='border-r border-sidebar-border bg-sidebar'>
      <SidebarHeader className='border-b border-sidebar-border px-5 py-3'>
        <NavLink
          to='/dashboard'
          className='flex items-center gap-3 rounded-md outline-none focus-visible:ring-2 focus-visible:ring-ring'
        >
          <div className='flex size-9 shrink-0 items-center justify-center rounded-lg bg-foreground text-background'>
            <BookOpen className='size-4.5' aria-hidden='true' />
          </div>
          <div className='flex min-w-0 flex-col'>
            <span className='truncate text-sm font-semibold tracking-tight text-foreground'>V-Dash</span>
            <span className='mt-0.5 text-xs text-muted-foreground'>Vektor Dashboard</span>
          </div>
        </NavLink>
      </SidebarHeader>

      <SidebarContent className='px-3 py-4'>
        <SidebarMenu className='gap-1'>
          <SidebarMenuItem>
            <SidebarMenuButton isActive={isPathActive(pathname, '/dashboard')} className='h-10 px-3 text-sm'>
              <NavLink to='/dashboard' className='flex items-center gap-3'>
                <LayoutDashboard aria-hidden='true' />
                <span>Dashboard</span>
              </NavLink>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
        <SidebarGroup className='p-0'>
          <SidebarGroupLabel className='h-8 px-3 text-[11px] font-medium uppercase tracking-[0.12em] text-muted-foreground'>
            Master Data
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu className='gap-1'></SidebarMenu>
          </SidebarGroupContent>
          <SidebarMenuItem>
            <SidebarMenuButton isActive={isPathActive(pathname, '/members')} className='h-10 px-3 text-sm'>
              <NavLink to='/members' className='flex items-center gap-3'>
                <User aria-hidden='true' />
                <span>Member</span>
              </NavLink>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton isActive={isPathActive(pathname, '/members')} className='h-10 px-3 text-sm'>
              <NavLink to='/members' className='flex items-center gap-3'>
                <Network aria-hidden='true' />
                <span>Organisasi</span>
              </NavLink>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton isActive={isPathActive(pathname, '/members')} className='h-10 px-3 text-sm'>
              <NavLink to='/members' className='flex items-center gap-3'>
                <BuildingComplex aria-hidden='true' />
                <span>Divisi</span>
              </NavLink>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarGroup>
        <SidebarGroup className='p-0'>
          <SidebarGroupLabel className='h-8 px-3 text-[11px] font-medium uppercase tracking-[0.12em] text-muted-foreground'>
            Kegiatan
          </SidebarGroupLabel>
          <SidebarMenuItem>
            <SidebarMenuButton isActive={isPathActive(pathname, '/event')} className='h-10 px-3 text-sm'>
              <NavLink to='/event' className='flex items-center gap-3'>
                <Calendar aria-hidden='true' />
                <span>Event</span>
              </NavLink>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton isActive={isPathActive(pathname, '/absensi')} className='h-10 px-3 text-sm'>
              <NavLink to='/absensi' className='flex items-center gap-3'>
                <Activity aria-hidden='true' />
                <span>Absensi</span>
              </NavLink>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton isActive={isPathActive(pathname, '/analisa-kehadiran')} className='h-10 px-3 text-sm'>
              <NavLink to='/analisa-kehadiran' className='flex items-center gap-3'>
                <ChartColumn aria-hidden='true' />
                <span>Analisa Kehadiran</span>
              </NavLink>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton isActive={isPathActive(pathname, '/analisa-kehadiran')} className='h-10 px-3 text-sm'>
              <NavLink to='/analisa-kehadiran' className='flex items-center gap-3'>
                <CalendarRange aria-hidden='true' />
                <span>Kalender Kegiatan</span>
              </NavLink>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarGroup>
        <SidebarGroup className='p-0'>
          <SidebarGroupLabel className='h-8 px-3 text-[11px] font-medium uppercase tracking-[0.12em] text-muted-foreground'>
            Rekrutmen
          </SidebarGroupLabel>
          <SidebarMenuItem>
            <SidebarMenuButton isActive={isPathActive(pathname, '/rekrutmen')} className='h-10 px-3 text-sm'>
              <NavLink to='/rekrutmen' className='flex items-center gap-3'>
                <UserGroup aria-hidden='true' />
                <span>Pendaftar</span>
              </NavLink>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarGroup>
        <SidebarGroup className='p-0'>
          <SidebarGroupLabel className='h-8 px-3 text-[11px] font-medium uppercase tracking-[0.12em] text-muted-foreground'>
            Project & Program
          </SidebarGroupLabel>
          <SidebarMenuItem>
            <SidebarMenuButton isActive={isPathActive(pathname, '/rekrutmen')} className='h-10 px-3 text-sm'>
              <NavLink to='/rekrutmen' className='flex items-center gap-3'>
                <FolderKanban aria-hidden='true' />
                <span>Project</span>
              </NavLink>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton isActive={isPathActive(pathname, '/rekrutmen')} className='h-10 px-3 text-sm'>
              <NavLink to='/rekrutmen' className='flex items-center gap-3'>
                <Target aria-hidden='true' />
                <span>Program Kerja</span>
              </NavLink>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarGroup>
        <SidebarGroup className='p-0'>
          <SidebarGroupLabel className='h-8 px-3 text-[11px] font-medium uppercase tracking-[0.12em] text-muted-foreground'>
            Keuangan
          </SidebarGroupLabel>
          <SidebarMenuItem>
            <SidebarMenuButton isActive={isPathActive(pathname, '/rekrutmen')} className='h-10 px-3 text-sm'>
              <NavLink to='/rekrutmen' className='flex items-center gap-3'>
                <Wallet aria-hidden='true' />
                <span>Overview Keuangan</span>
              </NavLink>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton isActive={isPathActive(pathname, '/rekrutmen')} className='h-10 px-3 text-sm'>
              <NavLink to='/rekrutmen' className='flex items-center gap-3'>
                <TrendingUp aria-hidden='true' />
                <span>Pemasukan</span>
              </NavLink>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton isActive={isPathActive(pathname, '/rekrutmen')} className='h-10 px-3 text-sm'>
              <NavLink to='/rekrutmen' className='flex items-center gap-3'>
                <TrendingDown aria-hidden='true' />
                <span>Pengeluaran</span>
              </NavLink>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton isActive={isPathActive(pathname, '/rekrutmen')} className='h-10 px-3 text-sm'>
              <NavLink to='/rekrutmen' className='flex items-center gap-3'>
                <ArrowLeftRight aria-hidden='true' />
                <span>Transaksi</span>
              </NavLink>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton isActive={isPathActive(pathname, '/rekrutmen')} className='h-10 px-3 text-sm'>
              <NavLink to='/rekrutmen' className='flex items-center gap-3'>
                <FileChartColumn aria-hidden='true' />
                <span>Laporan Keuangan</span>
              </NavLink>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarGroup>
        <SidebarGroup className='p-0'>
          <SidebarGroupLabel className='h-8 px-3 text-[11px] font-medium uppercase tracking-[0.12em] text-muted-foreground'>
            Pengaturan
          </SidebarGroupLabel>
          <SidebarMenuItem>
            <SidebarMenuButton isActive={isPathActive(pathname, '/rekrutmen')} className='h-10 px-3 text-sm'>
              <NavLink to='/rekrutmen' className='flex items-center gap-3'>
                <ShieldCheck aria-hidden='true' />
                <span>Role & Permissions</span>
              </NavLink>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton isActive={isPathActive(pathname, '/rekrutmen')} className='h-10 px-3 text-sm'>
              <NavLink to='/rekrutmen' className='flex items-center gap-3'>
                <Settings aria-hidden='true' />
                <span>Pengaturan Sistem</span>
              </NavLink>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarGroup>
      </SidebarContent>

      <SidebarRail />
    </Sidebar>
  );
}
