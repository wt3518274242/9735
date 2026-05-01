/**
 * @format
 */

import { urlByAppendingParams } from '../src/common/tool';

describe('urlByAppendingParams', () => {
  it('should append params to URL correctly', () => {
    const url = 'https://example.com/api';
    const params = {
      id: 123,
      name: 'test',
      type: 'value'
    };
    const expected = 'https://example.com/api?id=123&name=test&type=value';
    expect(urlByAppendingParams(url, params)).toBe(expected);
  });

  it('should handle URL with trailing ? correctly', () => {
    const url = 'https://example.com/api?';
    const params = {
      id: 123
    };
    const expected = 'https://example.com/api?id=123';
    expect(urlByAppendingParams(url, params)).toBe(expected);
  });

  it('should handle empty params correctly', () => {
    const url = 'https://example.com/api';
    const params = {};
    const expected = 'https://example.com/api?';
    expect(urlByAppendingParams(url, params)).toBe(expected);
  });
});