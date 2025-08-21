import React, { useEffect } from 'react'
import {
    Button,
    Box,
    Modal,
    ModalOverlay,
    ModalHeader,
    ModalBody,
    ModalFooter,
    ModalContent,
    ModalCloseButton,
    Flex,
} from '@chakra-ui/react'
import FormButton from '../FormButton'

const FormModal = ({ title, disclosure, id = "drawer-form", containerProps, children, isSubmitting, onSubmit, bodyProps, reset, maxW, hideFooter, onCloseFn, headerAddons, saveButtonText = "Save", saveButtonProps, footerContent, isSubmitDisabled }) => {
    const { isOpen, onClose } = disclosure

    useEffect(() => {
        if (!isOpen) {
            onCloseFn && onCloseFn()
        }
    }, [isOpen])

    return (
        <Modal
        size={{ base : 'xs', sm: 'sm', md: '2xl', xl: '5xl' }}
            isOpen={isOpen}
            onClose={() => {
                onClose()
                reset && reset()
                onCloseFn && onCloseFn()
            }}
            isCentered
            motionPreset="slideInBottom"
            allowPinchZoom={true}
            preserveScrollBarGap={true}
            scrollBehavior='inside'
        >
            <ModalOverlay />
                <ModalContent  maxH={{ base: "unset", md: "calc(100vh - 50px)" }} overflow={"auto"} {...containerProps} rounded="lg" >
                <Box as="form" onSubmit={onSubmit}>
                    <Flex align="center" justify="space-between">
                        <ModalHeader minW="50%">{title}</ModalHeader>
                    </Flex>
                    <ModalCloseButton />
        

                    <ModalBody mb={hideFooter && 2} {...bodyProps}>
                        {children}
                    </ModalBody>

                    {!hideFooter && (
                        <ModalFooter >
                            {footerContent
                                ? footerContent
                                : <>
                                    <Button variant='outline' mr={3} onClick={() => {
                                        onClose()
                                        reset && reset()
                                        onCloseFn && onCloseFn()
                                    }}>
                                        Cancel
                                    </Button>
                                    <FormButton
                                        type='submit'
                                        form={id}
                                        isLoading={isSubmitting}
                                        onClick={onSubmit}
                                        isDisabled={isSubmitDisabled}
                                        {...saveButtonProps}
                                    >
                                        {saveButtonText}
                                    </FormButton>
                                </>
                            }
                        </ModalFooter>
                    )}
                </Box>
            </ModalContent>
        </Modal>

    )
}

export default FormModal