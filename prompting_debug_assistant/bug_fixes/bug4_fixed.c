#include <stdio.h>

/**
 * Check if a given integer is within the inclusive range [min, max].
 */
int is_in_range(int value, int min, int max)
{
    if (value >= min && value <= max)
    {
        return 1;
    }
    return 0;
}

int main(void)
{
    int test_val = 150;
    if (is_in_range(test_val, 0, 100))
    {
        printf("%d is inside [0, 100]\n", test_val);
    }
    else
    {
        printf("%d is outside [0, 100]\n", test_val);
    }
    return 0;
}
