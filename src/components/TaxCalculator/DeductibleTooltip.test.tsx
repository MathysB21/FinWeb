import { render, screen, fireEvent } from '@testing-library/react';
import React from 'react';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';

// A simple wrapper component to test the ShadCN Tooltip
const DeductibleTooltip: React.FC<{ content: string; children: React.ReactNode }> = ({ content, children }) => (
  <TooltipProvider>
    <Tooltip>
      <TooltipTrigger asChild>{children}</TooltipTrigger>
      <TooltipContent>
        <p>{content}</p>
      </TooltipContent>
    </Tooltip>
  </TooltipProvider>
);

describe('DeductibleTooltip', () => {
  it('should render the tooltip trigger', () => {
    render(<DeductibleTooltip content="Example tooltip content"><span>Hover me</span></DeductibleTooltip>);
    expect(screen.getByText('Hover me')).toBeInTheDocument();
  });
});
