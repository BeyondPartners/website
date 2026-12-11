'use client'
import BeyondPartnersLogo from '@/components/shared/BeyondPartnersLogo'
import NavbarItem from '@/data/navbar'
import { cn } from '@/utils/cn'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import PropTypes from 'prop-types'
import { useEffect, useState } from 'react'
import { FaAngleDown, FaTimes } from 'react-icons/fa'

function withLocale(locale, href) {
  if (typeof href !== 'string') return href
  if (href.startsWith('#')) return `/${locale}${href}`
  if (href.startsWith('/')) return `/${locale}${href}`
  return href
}

const SecondaryNavbar = ({ locale, dict }) => {
  const { menuData } = NavbarItem
  const menu = dict?.nav?.menu ?? menuData.menuContent
  const bookingCalendlyUrl = dict?.common?.bookingCalendlyUrl ?? '/request-demo'
  const contactLabel = dict?.nav?.contact ?? 'Échanger avec un expert'
  const homeHref = locale ? `/${locale}` : '/'
  const logoAria = dict?.common?.brandHomeAria ?? 'BeyondPartners — accueil'
  const pathname = usePathname()
  const [innerMobileMenu, setInnerMobileMenu] = useState(false)
  const [sticky, setSticky] = useState(false)
  const handleStickyNavbar = () => {
    if (window.scrollY >= 20) {
      setSticky(true)
    } else {
      setSticky(false)
    }
  }
  useEffect(() => {
    window.addEventListener('scroll', handleStickyNavbar)

    return () => {
      window.removeEventListener('scroll', handleStickyNavbar)
    }
  }, [])

  return (
    <header>
      <div
        className={cn(
          'fixed left-0 z-50 w-full bg-transparent transition-all duration-500 max-md:z-[500]',
          sticky ? 'nav-sticky' : '',
          'top-8',
        )}>
        <nav className="relative container flex items-center">
          <div className="nav-logo flex items-center">
            <Link
              href={homeHref}
              aria-label={logoAria}
              className="inline-flex items-center leading-none focus-visible:rounded-sm focus-visible:ring-2 focus-visible:ring-[#612D3A]/35 focus-visible:outline-none">
              <BeyondPartnersLogo showIcon={false} className="text-base leading-none sm:text-lg xl:text-xl" />
            </Link>
          </div>
          <ul className="nav-list rounded-large shadow-nav hidden shrink-0 bg-white p-2.5 lg:ml-4 lg:flex xl:ml-10 2xl:ml-15 [&>*]:shrink-0 [&>*:not(:last-child)]:me-0 xl:[&>*:not(:last-child)]:me-1">
            {menu.map((menuItem) => (
              <li
                className={`${menuItem.megaMenu ? 'group' : !menuItem.path ? 'group relative' : ''}`}
                key={menuItem.id}>
                {menuItem.path ? (
                  <Link
                    href={withLocale(locale, menuItem.path)}
                    className={cn(
                      'rounded-large font-Inter text-paragraph flex items-center border border-transparent px-3 py-[5px] text-sm leading-7 font-medium whitespace-nowrap capitalize transition-colors duration-500 hover:bg-zinc-100 hover:duration-500 lg:px-2.5 xl:px-4 xl:text-base xl:leading-8 2xl:px-5',
                      pathname === withLocale(locale, menuItem.path) ? 'active' : '',
                    )}>
                    {menuItem.title}
                  </Link>
                ) : menuItem.megaMenu ? (
                  <>
                    <Link
                      href="#"
                      className={cn(
                        'group rounded-large font-Inter text-paragraph flex items-center border border-transparent px-3 py-[5px] text-sm leading-7 font-medium whitespace-nowrap transition-colors duration-500 hover:bg-zinc-100 hover:duration-500 lg:px-2.5 xl:px-4 xl:text-base xl:leading-8 2xl:px-5',
                        menuItem.title === 'page' ? 'active' : '',
                      )}>
                      {menuItem.title}
                      <FaAngleDown className="text-paragraph mt-1 ml-1 duration-500 group-hover:rotate-180" />
                    </Link>
                    <div className="rounded-medium absolute top-12 left-0 z-10 grid w-full origin-top scale-y-0 items-center gap-15 bg-white p-2.5 text-gray-900 opacity-0 shadow-lg duration-500 group-hover:scale-y-100 group-hover:opacity-100 md:grid-cols-12">
                      <ul className="col-span-8 columns-3 gap-10 px-15">
                        {menuItem.submenu.map((submenuItem) => (
                          <li
                            className="text-paragraph before:bg-paragraph relative overflow-hidden py-2.5 text-base capitalize before:absolute before:bottom-0 before:left-0 before:h-[2px] before:w-full before:origin-right before:scale-x-0 before:transition-transform before:duration-500 before:content-[''] before:hover:origin-left before:hover:scale-x-100"
                            key={submenuItem.id}>
                            <Link href={submenuItem.path} className="flex">
                              {submenuItem.title}
                            </Link>
                          </li>
                        ))}
                      </ul>
                      <div className="relative col-span-4 h-full">
                        <Image
                          src={menuItem.imageLight}
                          width={350}
                          height={350}
                          alt="navbar"
                          className="!w-full rounded-2xl"
                        />
                        <Image
                          src={menuItem.imageDark}
                          width={350}
                          height={350}
                          alt="navbar"
                          className="hidden !w-full rounded-2xl"
                        />
                      </div>
                    </div>
                  </>
                ) : (
                  <>
                    <Link
                      href="#"
                      className={cn(
                        'rounded-large font-Inter text-paragraph flex items-center border border-transparent px-3 py-[5px] text-sm leading-7 font-medium whitespace-nowrap capitalize transition-colors duration-500 hover:bg-zinc-100 hover:duration-500 lg:px-2.5 xl:px-4 xl:text-base xl:leading-8 2xl:px-5',
                        menuItem.title === 'home' ? 'active' : '',
                      )}>
                      {menuItem.title}
                      <FaAngleDown className="text-paragraph mt-1 ml-1 duration-500 group-hover:rotate-180" />
                    </Link>
                    <ul className="absolute top-12 left-0 z-10 min-w-[250px] origin-top scale-y-0 rounded-md bg-white p-5 opacity-0 duration-500 group-hover:scale-y-100 group-hover:opacity-100 [&>*:not(:first-child)]:mt-2.5 [&>*:not(:last-child)]:border-b [&>*:not(:last-child)]:border-dashed [&>*:not(:last-child)]:border-gray-200">
                      {menuItem.submenu.map((submenuItem) => (
                        <li
                          className="text-paragraph before:bg-paragraph relative overflow-hidden pb-2.5 text-base capitalize duration-500 before:absolute before:bottom-0 before:left-0 before:h-[2px] before:w-full before:origin-right before:scale-x-0 before:transition-transform before:duration-500 before:content-[''] before:hover:origin-left before:hover:scale-x-100"
                          key={submenuItem.id}>
                          <Link href={submenuItem.path} className="flex">
                            {submenuItem.title}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </>
                )}
              </li>
            ))}
          </ul>

          <ul className="ml-auto flex items-center [&>*:not(:last-child)]:me-2.5">
            <li className="flex items-center max-lg:hidden">
              <Link
                href={bookingCalendlyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-navbar btn-sm text-sm whitespace-nowrap xl:text-base">
                {contactLabel}
              </Link>
            </li>
            <li className="flex items-center lg:hidden">
              <button
                className="mobile-menu-button relative flex size-10 items-center justify-center rounded-full bg-white outline-none"
                onClick={() => setInnerMobileMenu(!innerMobileMenu)}>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 14" fill="none" className="size-5">
                  <path
                    d="M0 1C0 0.447715 0.447715 0 1 0H21C21.5523 0 22 0.447715 22 1C22 1.55228 21.5523 2 21 2H1C0.447716 2 0 1.55228 0 1Z"
                    fill=""
                    className="fill-paragraph"
                  />
                  <path
                    d="M8 7C8 6.44772 8.44772 6 9 6H21C21.5523 6 22 6.44772 22 7C22 7.55228 21.5523 8 21 8H9C8.44772 8 8 7.55228 8 7Z"
                    fill=""
                    className="fill-paragraph"
                  />
                  <path
                    d="M4 13C4 12.4477 4.44772 12 5 12H21C21.5523 12 22 12.4477 22 13C22 13.5523 21.5523 14 21 14H5C4.44772 14 4 13.5523 4 13Z"
                    fill=""
                    className="fill-paragraph"
                  />
                </svg>
              </button>
            </li>
          </ul>

          <div className={cn('mobile-menu max-lg:overflow-y-auto', innerMobileMenu ? 'open' : 'close')}>
            <button
              className="navbar-toggle-close absolute top-5 right-6 flex size-10 items-center justify-center rounded-full bg-white outline-none"
              onClick={() => setInnerMobileMenu(!innerMobileMenu)}>
              <FaTimes />
            </button>
            <ul className="nav-list mt-28 flex w-full max-w-full flex-col gap-5 landscape:h-full">
              {menu.map((menuItem) => (
                <li className={`${menuItem.path ? '' : 'group relative'}`} key={menuItem.id}>
                  {menuItem.path ? (
                    <Link
                      href={withLocale(locale, menuItem.path)}
                      className={cn(
                        'rounded-large font-Inter text-paragraph flex items-center border border-transparent px-5 py-[5px] text-base leading-8 font-medium transition-colors duration-500 hover:bg-zinc-100 hover:duration-500 lg:px-4 xl:px-5',
                        pathname === withLocale(locale, menuItem.path) ? 'active' : '',
                      )}
                      onClick={() => setInnerMobileMenu(!innerMobileMenu)}>
                      {menuItem.title}
                    </Link>
                  ) : menuItem.megaMenu ? (
                    <>
                      <Link
                        href="#"
                        className="group rounded-large font-Inter text-paragraph flex items-center border border-transparent px-5 py-[5px] text-base leading-8 font-medium transition-colors duration-500 hover:bg-zinc-100 hover:duration-500 lg:px-4 xl:px-5">
                        {menuItem.title}
                        <FaAngleDown className="text-paragraph mt-1 ml-auto duration-500 group-hover:rotate-180" />
                      </Link>
                      <div className="rounded-medium absolute top-12 left-0 z-10 w-full origin-top scale-y-0 items-center bg-white p-6 text-gray-900 opacity-0 shadow-lg duration-500 group-hover:scale-y-100 group-hover:opacity-100">
                        <ul className="mb-15 w-full columns-2 gap-10">
                          {menuItem.submenu.map((submenuItem) => (
                            <li
                              className="text-paragraph before:bg-paragraph relative overflow-hidden py-2.5 text-base capitalize before:absolute before:bottom-0 before:left-0 before:h-[2px] before:w-full before:origin-right before:scale-x-0 before:transition-transform before:duration-500 before:content-[''] before:hover:origin-left before:hover:scale-x-100"
                              key={submenuItem.id}>
                              <Link
                                href={submenuItem.path}
                                className="flex"
                                onClick={() => setInnerMobileMenu(!innerMobileMenu)}>
                                {submenuItem.title}
                              </Link>
                            </li>
                          ))}
                        </ul>
                        <div className="max-w-full">
                          <Image
                            src={menuItem.imageLight}
                            width={350}
                            height={350}
                            alt="navbar"
                            className="!w-full rounded-2xl"
                          />
                          <Image
                            src={menuItem.imageDark}
                            width={350}
                            height={350}
                            alt="navbar"
                            className="hidden !w-full rounded-2xl"
                          />
                        </div>
                      </div>
                    </>
                  ) : (
                    <>
                      <Link
                        href="#"
                        className="rounded-large font-Inter text-paragraph flex items-center border border-transparent px-5 py-[5px] text-base leading-8 font-medium transition-colors duration-500 hover:bg-zinc-100 hover:duration-500 lg:px-4 xl:px-5">
                        {menuItem.title}
                        <FaAngleDown className="text-paragraph mt-1 ml-auto duration-500 group-hover:rotate-180" />
                      </Link>
                      <ul className="absolute top-12 left-0 z-10 min-w-full origin-top scale-y-0 rounded-3xl bg-white p-8 opacity-0 duration-500 group-hover:scale-y-100 group-hover:opacity-100 [&>*:not(:first-child)]:mt-2.5 [&>*:not(:last-child)]:border-b [&>*:not(:last-child)]:border-dashed [&>*:not(:last-child)]:border-gray-200">
                        {menuItem.submenu.map((submenuItem) => (
                          <li
                            className="text-paragraph before:bg-paragraph relative overflow-hidden pb-2.5 text-base capitalize duration-500 before:absolute before:bottom-0 before:left-0 before:h-[2px] before:w-full before:origin-right before:scale-x-0 before:transition-transform before:duration-500 before:content-[''] before:hover:origin-left before:hover:scale-x-100"
                            key={submenuItem.id}>
                            <Link
                              href={submenuItem.path}
                              className="flex"
                              onClick={() => setInnerMobileMenu(!innerMobileMenu)}>
                              {submenuItem.title}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </>
                  )}
                </li>
              ))}

              <li>
                <Link
                  href={bookingCalendlyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-navbar btn-sm">
                  {contactLabel}
                </Link>
              </li>
            </ul>
          </div>
        </nav>
      </div>
    </header>
  )
}

SecondaryNavbar.propTypes = {
  locale: PropTypes.string,
  dict: PropTypes.object,
}

export default SecondaryNavbar
