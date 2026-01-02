'use client';
import { useRouter } from 'next/navigation';
// import { useDictionary } from '@/context/DictionaryProvider';
// import { useTheme } from 'next-themes';
// import {
//   DropdownMenu,
//   DropdownMenuContent,
//   DropdownMenuItem,
//   DropdownMenuTrigger,
// } from '@/components/ui/dropdown-menu';
// import { Moon, Sun } from 'lucide-react';

import { useEffect, useState } from 'react';
// import Image from 'next/image';
// import Link from 'next/link';
// import { useLocale } from '@/context/LocaleProvider';
// import { Input } from './ui/input';
// import { navItems } from './app-sidebar';
// import Link from 'next/link';
// import { Button } from './ui/button';
import Image from 'next/image';

export function Header() {
  // const { setTheme } = useTheme();
  const [visible, setVisible] = useState(true);
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [isOpenMenu, setIsOpenMenu] = useState(false);
  const [lastScroll, setLastScroll] = useState(0);
  // const [searchTerm, setSearchTerm] = useState('');

  const router = useRouter();
  // const dict = useDictionary();
  // const locale = useLocale();

  // const changeLanguage = (lng: string) => {
  //   router.push(`/${lng}`);
  // };

  useEffect(() => {
    const handleScroll = () => {
      const currentScroll = window.scrollY;

      if (currentScroll > lastScroll && currentScroll > 50) {
        // scroll xuống
        setVisible(false);
      } else {
        // scroll lên
        setVisible(true);
      }

      setLastScroll(currentScroll);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScroll]);

  // const handleSearch = e => {
  //   setSearchTerm(e.target.value);
  // };

  useEffect(() => {
    if (isOpenMenu) {
      document.body.classList.add('overflow-hidden');
    } else {
      document.body.classList.remove('overflow-hidden');
    }
  }, [isOpenMenu]);

  return (
    <>
      <header
        className={`!z-[50] shadow-sm fixed top-0 left-0 w-full p-4 px-6 transition-transform duration-300 !bg-white ${
          visible || isOpenMenu ? 'translate-y-0 ' : '-translate-y-full'
        }`}
      >
        <div className="flex  mx-auto items-center justify-between">
          <div className="flex-1">
            <Image
              src="/images/logo.svg"
              alt="Logo"
              width={100}
              height={100}
              style={{ width: 'auto', height: 'auto' }}
              className="cursor-pointer"
              onClick={() => router.push('/')}
            />
          </div>
          <div className="flex-1 flex w-[100%] justify-end items-center">
            {/* <div className="hidden lg:flex justify-end items-center border rounded-[90px] border-[#E6E8EC] w-full max-w-[600px] h-[48px] p-4 pr-2">
              <Search width={17} height={17} color="black" />
              <Input
                id={searchTerm}
                type="text"
                onChange={handleSearch}
                className="text-[#23262F80] w-full ml-0 font-['roboto] !outline-none !border-none !ring-0 !shadow-none"
                placeholder="Search"
              />
            </div>
            <Button
              onClick={() => router.push('/play')}
              className="ml-4 flex justify-end items-center h-[40px] lg:h-[44px] rounded-[8px] text-white hover:cursor-pointer bg-[#3772FF]"
              variant="default"
            >
              <span>Play now</span>
            </Button>
            <div
              onClick={() => setIsOpenMenu(!isOpenMenu)}
              className="flex lg:hidden justify-end items-center h-[48px]  hover:cursor-pointer p-4 pr-2"
            >
              {isOpenMenu ? (
                <XIcon color="#777E90" />
              ) : (
                <MenuIcon color="#777E90" />
              )}
            </div> */}

            {/* <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="icon">
                  <Sun className="h-[1.2rem] w-[1.2rem] scale-100 rotate-0 transition-all dark:scale-0 dark:-rotate-90" />
                  <Moon className="absolute h-[1.2rem] w-[1.2rem] scale-0 rotate-90 transition-all dark:scale-100 dark:rotate-0" />
                  <span className="sr-only">{dict.toggleTheme}</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={() => setTheme('light')}>
                  {dict.light || 'Light'}
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setTheme('dark')}>
                  {dict.dark || 'Dark'}
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setTheme('system')}>
                  {dict.system || 'System'}
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            <div className="flex ml-2 space-x-2">
              <Button onClick={() => changeLanguage('en')} variant="outline">
                EN
              </Button>
              <Button onClick={() => changeLanguage('vi')} variant="outline">
                VI
              </Button>
            </div> */}
            {/* <Button
              onClick={() => router.push('/play')}
              className="ml-4 flex justify-end items-center h-[40px] lg:h-[44px] rounded-[8px] text-white hover:cursor-pointer bg-[#3772FF]"
              variant="default"
            >
              <span>Play now</span>
            </Button> */}
          </div>
        </div>
        {/* {isOpenMenu && (
          <div className="absolute top-[70px] left-0 w-full h-[calc(100vh)] bg-white z-50 overflow-hidden ">
            <div className="w-full bg-white z-50 p-4 h-[100vh] pb-[100px] overflow-scroll">
              <div className="flex flex-col justify-start items-center mt-3 animate-in fade-in duration-300">
                <div className="flex justify-center items-center border rounded-[90px] border-[#E6E8EC] w-full max-w-[600px] h-[48px] p-4 pr-2">
                  <Search width={17} height={17} color="black" />
                  <Input
                    id={searchTerm}
                    type="text"
                    onChange={handleSearch}
                    className="text-[#23262F80] w-full ml-0 font-['roboto] !outline-none !border-none !ring-0 !shadow-none"
                    placeholder="Search"
                  />
                </div>
              </div>

              <nav className="p-2 animate-in slide-in-from-left duration-300 mt-4">
                <ul className="space-y-4">
                  {navItems.map(item => (
                    <li key={item.href || item.title}>
                      {item.href ? (
                        <Link
                          href={item.href}
                          className={`block hover:bg-gray-100 dark:hover:bg-gray-700 my-4 ${
                            item.disabled
                              ? 'text-gray-400 cursor-not-allowed'
                              : ''
                          }`}
                          aria-disabled={item.disabled}
                        >
                          {item.title}
                        </Link>
                      ) : (
                        <span className="block font-['roboto-semibold'] my-4">
                          {item.title}
                        </span>
                      )}
                      {item.items && (
                        <ul className="space-y-4">
                          {item.items.map(subItem => (
                            <li key={subItem.href}>
                              <Link
                                href={`/${locale}${subItem.href!}`}
                                onClick={() => setIsOpenMenu(false)}
                                className={`flex justify-between align-baseline items-center font-['roboto'] hover:bg-gray-100 dark:hover:bg-gray-700 ${
                                  subItem.disabled
                                    ? 'text-gray-400 cursor-not-allowed'
                                    : 'text-[#868686]'
                                }`}
                                aria-disabled={subItem.disabled}
                              >
                                {subItem.title}
                                <Image
                                  src="/images/arrow-right.png"
                                  width={12}
                                  height={12}
                                  alt="arrow-right"
                                  className="max-h-[12px]"
                                />
                              </Link>
                            </li>
                          ))}
                        </ul>
                      )}
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          </div>
        )} */}
      </header>
    </>
  );
}
