import {  Flex, PinInput, PinInputField, SimpleGrid, Text } from '@chakra-ui/react'
import React from 'react'
import { Controller } from 'react-hook-form'

const FormPinInput = ({ control, id, rules, size = "lg", fieldProps, count = 6, errors }) => {
    return (
        <Controller
            control={control}
            name={id}
            rules={rules}
            render={({ field: { onChange, onBlur, value, ref, ...rest } }) => (
                <Flex direction='column' align='center' gap={3}>
                    <SimpleGrid gap={{base:2, md: 6, xl:10}} columns={count} placeItems={"center"}>
                        <PinInput
                            value={value}
                            onChange={onChange}
                            onBlur={onBlur}
                            ref={ref}
                            id={id}
                            errorBorderColor='red'
                            otp
                            autocomplete="one-time-code"
                            size={{base: 'sm', md: size}}
                            placeholder=''
                            {...rest}
                        >
                            {new Array(count).fill("").map((_, index) => (
                                <PinInputField key={index} {...fieldProps} />
                            ))}
                        </PinInput>
                    </SimpleGrid>
                    <Text mt={1} color="#FC8181" fontSize={"14px"}>
                        {errors[id] && errors[id].message}
                    </Text>
                </Flex>
            )}
        />
    )
}

export default FormPinInput