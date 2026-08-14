interface ImageElementRequiredProps {
  imgSrc: string;
  imgAlt: string;
}

interface ImageElementOptionalProps {
  width?: number;
  height?: number;
  avatar?: boolean;
}

interface PageInfoRequiredProps {
  pageName: string;
  pageDescription: string;
}

interface PageInfoOptionalProps {
  extraText?: string;
}

export interface ImageElementProps extends ImageElementRequiredProps, ImageElementOptionalProps {}
export interface PageInfoProps extends PageInfoRequiredProps, PageInfoOptionalProps {}
