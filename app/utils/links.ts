export interface NavigationLink {
  label: string
  icon?: string
  to: string
}

export const navLinks: NavigationLink[] = [{
  label: 'Home',
  to: '/'
}, {
  label: 'About',
  to: '/about'
}]
