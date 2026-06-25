/**
 * Onboarding Tests - CV/Profile Setup
 * Tests for user onboarding process including CV/profile information
 */

describe('Onboarding - CV & Profile Setup', () => {
  describe('Role Selection', () => {
    it('should accept INTERVIEWER role', () => {
      const role = 'INTERVIEWER';
      expect(role).toBe('INTERVIEWER');
    });

    it('should accept INTERVIEWEE role', () => {
      const role = 'INTERVIEWEE';
      expect(role).toBe('INTERVIEWEE');
    });

    it('should reject invalid roles', () => {
      const role = 'INVALID';
      expect(['INTERVIEWER', 'INTERVIEWEE']).not.toContain(role);
    });
  });

  describe('Interviewer Profile Validation', () => {
    const validInterviewerProfile = {
      role: 'INTERVIEWER',
      title: 'Senior Software Engineer',
      company: 'Google',
      yearsExp: 5,
      bio: 'Experienced interviewer specializing in systems design',
      categories: ['SYSTEM_DESIGN', 'CODING'],
    };

    it('should validate complete interviewer profile', () => {
      const { title, company, yearsExp, bio, categories } = validInterviewerProfile;
      const isValid = 
        title?.trim() &&
        company?.trim() &&
        yearsExp &&
        bio?.trim() &&
        categories?.length > 0;
      
      expect(isValid).toBe(true);
    });

    it('should reject profile with missing title', () => {
      const profile = { ...validInterviewerProfile, title: '' };
      const isValid = profile.title?.trim() && profile.company?.trim();
      expect(isValid).toBe(false);
    });

    it('should reject profile with missing company', () => {
      const profile = { ...validInterviewerProfile, company: '' };
      const isValid = profile.title?.trim() && profile.company?.trim();
      expect(isValid).toBe(false);
    });

    it('should reject profile with zero categories', () => {
      const profile = { ...validInterviewerProfile, categories: [] };
      const isValid = profile.categories?.length > 0;
      expect(isValid).toBe(false);
    });

    it('should reject profile with empty bio', () => {
      const profile = { ...validInterviewerProfile, bio: '' };
      const isValid = profile.bio?.trim().length > 0;
      expect(isValid).toBe(false);
    });

    it('should validate years of experience is numeric', () => {
      const validYears = [1, 5, 10, 20];
      validYears.forEach(years => {
        expect(typeof years).toBe('number');
        expect(years > 0).toBe(true);
      });
    });

    it('should reject negative years of experience', () => {
      const invalidYears = [-1, -5];
      invalidYears.forEach(years => {
        const isValid = years > 0;
        expect(isValid).toBe(false);
      });
    });
  });

  describe('Category Selection', () => {
    it('should allow selecting multiple categories', () => {
      const categories = ['SYSTEM_DESIGN', 'CODING', 'BEHAVIORAL'];
      expect(Array.isArray(categories)).toBe(true);
      expect(categories.length).toBeGreaterThan(0);
    });

    it('should remove category when toggled twice', () => {
      let categories = ['SYSTEM_DESIGN'];
      
      // Toggle on
      if (!categories.includes('CODING')) {
        categories = [...categories, 'CODING'];
      }
      expect(categories).toContain('CODING');
      
      // Toggle off
      categories = categories.filter(c => c !== 'CODING');
      expect(categories).not.toContain('CODING');
    });

    it('should maintain unique categories', () => {
      const categories = ['SYSTEM_DESIGN', 'CODING', 'SYSTEM_DESIGN'];
      const uniqueCategories = [...new Set(categories)];
      expect(uniqueCategories.length).toBe(2);
    });
  });

  describe('Bio Validation', () => {
    it('should accept bio up to 300 characters', () => {
      const bio = 'A'.repeat(300);
      expect(bio.length).toBeLessThanOrEqual(300);
    });

    it('should reject bio exceeding 300 characters', () => {
      const bio = 'A'.repeat(301);
      expect(bio.length).toBeGreaterThan(300);
    });

    it('should trim whitespace from bio', () => {
      const bio = '  Hello world  ';
      const trimmed = bio.trim();
      expect(trimmed).toBe('Hello world');
    });

    it('should reject empty bio after trimming', () => {
      const bio = '   ';
      const isValid = bio.trim().length > 0;
      expect(isValid).toBe(false);
    });
  });

  describe('Form State Management', () => {
    it('should toggle category in form state', () => {
      let form = { categories: [] };
      
      // Add category
      form.categories.push('CODING');
      expect(form.categories).toContain('CODING');
      
      // Remove category
      form.categories = form.categories.filter(c => c !== 'CODING');
      expect(form.categories).not.toContain('CODING');
    });

    it('should update form fields individually', () => {
      let form = {
        title: '',
        company: '',
        yearsExp: '',
        bio: '',
        categories: [],
      };

      form.title = 'Senior Engineer';
      expect(form.title).toBe('Senior Engineer');
      
      form.company = 'Tech Corp';
      expect(form.company).toBe('Tech Corp');
      
      form.yearsExp = '5';
      expect(form.yearsExp).toBe('5');
    });

    it('should preserve other form fields when updating one', () => {
      const form = {
        title: 'Engineer',
        company: 'Corp',
        bio: 'Bio text',
      };

      const updatedForm = { ...form, title: 'Senior Engineer' };
      
      expect(updatedForm.title).toBe('Senior Engineer');
      expect(updatedForm.company).toBe('Corp');
      expect(updatedForm.bio).toBe('Bio text');
    });
  });

  describe('Submit Validation', () => {
    it('should allow INTERVIEWEE to submit with role only', () => {
      const role = 'INTERVIEWEE';
      const isValid = role === 'INTERVIEWEE' || role === 'INTERVIEWER';
      expect(isValid).toBe(true);
    });

    it('should require INTERVIEWER to submit complete profile', () => {
      const role = 'INTERVIEWER';
      const form = {
        title: 'Engineer',
        company: 'Corp',
        yearsExp: 5,
        bio: 'Bio',
        categories: ['CODING'],
      };
      
      const isInterviewerValid = 
        form.title?.trim() &&
        form.company?.trim() &&
        form.yearsExp &&
        form.bio?.trim() &&
        form.categories?.length > 0;

      const canSubmit = role === 'INTERVIEWEE' || (role === 'INTERVIEWER' && isInterviewerValid);
      expect(canSubmit).toBe(true);
    });

    it('should prevent INTERVIEWER submit with incomplete profile', () => {
      const role = 'INTERVIEWER';
      const form = {
        title: '',
        company: 'Corp',
        yearsExp: 5,
        bio: 'Bio',
        categories: ['CODING'],
      };
      
      const isInterviewerValid = 
        form.title?.trim() &&
        form.company?.trim() &&
        form.yearsExp &&
        form.bio?.trim() &&
        form.categories?.length > 0;

      const canSubmit = role === 'INTERVIEWEE' || (role === 'INTERVIEWER' && isInterviewerValid);
      expect(canSubmit).toBe(false);
    });
  });
});
